Diretrizes de Arquitetura e Regras de Negócio: SaaS Yby (Notification Hub)

1. Visão Geral e Missão do Produto

O SaaS Yby é uma plataforma de infraestrutura de notificações multicanal (E-mail, SMS, WhatsApp, Push) projetada para operar como uma camada de abstração crítica de alta escala. Sua missão é remover a complexidade intrínseca da integração direta com múltiplos provedores, oferecendo orquestração inteligente, gestão de preferências e resiliência nativa através de uma API unificada. O valor central reside na transformação de gateways de mensageria brutos em um ecossistema de comunicação governável e observável.

Objetivos de Engenharia:

* Escalabilidade: Processamento assíncrono capaz de suportar bursts massivos via arquitetura baseada em eventos.
* Observabilidade Forense: Rastreabilidade granular de ponta a ponta, permitindo auditoria de cada estado da mensagem (ingestão, processamento, envio, recebimento e leitura).
* Resiliência: Tolerância a falhas externas via políticas de retry adaptativas e isolamento de falhas por tenant.

1. Stack Tecnológica ("Antigravity")

A seleção tecnológica prioriza o throughput computacional e a estabilidade em ambientes distribuídos.

Componente Tecnologia Escolhida Papel Arquitetural
Núcleo de Processamento .NET 8 (C#) Backend robusto para orquestração distribuída e alta concorrência.
Interface de Usuário Next.js Dashboard administrativo e portal do desenvolvedor.
Email Editor GrapesJS Editor visual drag-and-drop integrado ao frontend Next.js.
Persistência de Dados MongoDB Armazenamento NoSQL para alta flexibilidade e telemetria volumosa.
Mensageria RabbitMQ Broker de mensagens para desacoplamento e persistência de filas.
Orquestrador de Filas MassTransit Abstração de mensageria com suporte a padrões de resiliência.
Engine de Templates Fluid Renderização segura e de alta performance de Liquid Templates.
Armazenamento Cloudflare R2 Storage de objetos compatível com S3 com custo zero de egress.

1. Estratégia Multi-tenancy e Persistência de Dados

O sistema adota o modelo de Single Database com isolamento lógico via tenantId.

* Indexação e Performance: É obrigatória a criação de índices compostos em tenantId para todas as coleções de negócio. Em cenários de leitura massiva (bilhões de documentos), deve-se implementar o padrão Seek Pagination (utilizando createdAt + _id) para evitar a degradação de performance associada ao skip/limit tradicional.
* Logs de Envio (Time Series): Utilizar obrigatoriamente Time Series Collections do MongoDB (v5.0+).
  * Otimização v6.3+: Versões superiores a 6.3 criam automaticamente índices compostos no metaField + timeField.
  * Configuração: O timeField deve ser o createdAt. O metaField deve obrigatoriamente conter tenantId, channel, provider e templateId para otimizar os padrões de consulta do dashboard.
  * Retenção: Configurar TTL (Time To Live) para expiração automática de 30 dias.

1. Mensageria e Orquestração com MassTransit

A arquitetura de mensageria deve garantir entrega confiável e controle estrito de vazão.

* Rate Limiting Distribuído: O filtro UseRateLimit nativo do MassTransit é insuficiente por ser local ao processo. Para garantir o cumprimento de SLAs globais por tenant em múltiplos pods, deve-se implementar um filtro customizado (IFilter<ConsumeContext<T>>) utilizando Redis com scripts Lua. Este é o único árbitro global capaz de coordenar limites de vazão em todo o cluster.
* Concorrência e Ordenação: O uso de UsePartitioner é mandatório para garantir a ordenação de mensagens por OrganizationId/TenantId. Atenção: O particionamento é local ao pod; a consistência global de estado deve ser garantida via transações no banco de dados.

1. Padrões de API e Idempotência

Para mitigar disparos duplicados em cenários de instabilidade de rede, a API de ingestão deve ser rigorosamente idempotente.

* Header Idempotency-Key: Implementação obrigatória via biblioteca Idempotency.AspNetCore com MongoDB como store.
* Outbox Pattern: É imperativo adotar o Outbox Pattern. A persistência do estado de negócio, o registro de idempotência e o enfileiramento da mensagem no MassTransit devem ocorrer em uma única transação atômica (ou transação MongoDB). Isso garante semântica de entrega "exactly-once" para o pipeline de processamento.

1. Engine de Renderização de Templates

A biblioteca Fluid é a escolha oficial para o processamento de Liquid Templates.

* Benchmarks: Fluid demonstra performance 60% superior e consome aproximadamente 50% menos memória que o Scriban em cenários de alta escala.
* Segurança: O uso de sandboxing e whitelisting de membros acessíveis é obrigatório para impedir que templates de um tenant acessem propriedades de sistema ou dados de outros clientes.

1. Regras de Negócio: Modelo de Créditos e BYOL

O SaaS Yby opera no modelo BYOL (Bring Your Own License), onde o cliente fornece suas credenciais (Twilio, SendGrid, Meta).

* Orchestration Credits: A cobrança baseia-se na complexidade computacional da orquestração, não na revenda da telecomunicação. WhatsApp exige maior peso devido ao processamento bidirecional de webhooks, gestão de janela conversacional de 24h e hospedagem de mídia rica.
* Sistema de Pesos:
  * E-mail: 1 Crédito.
  * SMS (Nacional): 15-25 Créditos.
  * WhatsApp (Utilidade/Autenticação): 40-50 Créditos.
  * WhatsApp (Marketing): 100-150 Créditos.
* Validação: A verificação de saldo deve ser síncrona e ocorrer antes da ingestão na fila (HTTP 402 em caso de saldo insuficiente).

1. Gestão de Falhas e Observabilidade (DLQ & Retries)

* Retry Policy: Implementar Backoff Exponencial (ex: 3min, 10min, 30min).
* Taxonomia de DLQs:
  * Application DLQ: Erros de payload, falhas de renderização ou variáveis faltantes.
  * Provider DLQ: Rejeições externas (Hard Bounces, números inexistentes).
* Pre-flight Checks & UX: O sistema deve realizar Linting de templates antes do disparo (especialmente para WhatsApp, validando sequências de variáveis como {{1}}, {{2}}). Falhas transitórias (Soft Bounces) devem ser exibidas no dashboard como "Tentando" ou "Retentando", evitando ansiedade desnecessária no usuário final.

1. Armazenamento de Anexos e Otimização de Custos (Egress)

Para a gestão de arquivos (faturas, comprovantes), a transição do Vercel Blob (MVP) para o Cloudflare R2 é mandatória para produção.

* Justificativa Econômica: Em um cenário de transferência de 5TB de dados, provedores como Vercel ou AWS S3 podem gerar faturas de US 500 a US 900 apenas em taxas de Egress (Data Transfer Out). O Cloudflare R2 possui taxa de Egress Zero, preservando a margem operacional do SaaS em escala.

1. Ambientes de Desenvolvimento: Sandbox vs. Test Mode

* Sandbox (Mock): Uso de simuladores internos. As mensagens são interceptadas e visualizadas apenas no dashboard, sem custo ou disparo real.
* Test Mode (Whitelist): Utiliza credenciais reais (BYOL), mas restringe o tráfego a "Internal Testers" autorizados.
* Catch-all: Mensagens para destinatários fora da whitelist devem ser obrigatoriamente redirecionadas para uma caixa de segurança (ex: <dev-testes@yby.com>) ou canal de Slack, garantindo que nenhum cliente real receba notificações de teste/staging.

1. Glossário Técnico para Agentes de IA

* MassTransit: Framework de abstração para RabbitMQ em .NET com suporte a Saga e Retries.
* Liquid Template: Linguagem de marcação segura para templates dinâmicos.
* Idempotency-Key: Header para garantir que a mesma operação não seja processada duplicadamente.
* Egress Fees: Taxas de saída de dados cobradas por provedores de nuvem.
* BYOL (Bring Your Own License): Modelo onde o cliente utiliza suas próprias chaves de API de provedores externos.
* Outbox Pattern: Padrão que garante a atomicidade entre a persistência no banco e a publicação da mensagem na fila.
* Seek Pagination: Método de paginação eficiente para grandes volumes de dados (evita offset).
