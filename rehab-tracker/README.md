# Reabilita

Aplicativo pessoal de acompanhamento de reabilitação esportiva. Inclui plano de 16 semanas, biblioteca de exercícios, check-in de dor e um indicador simples de prontidão para progressão.

## Executar localmente

```bash
pnpm install
pnpm dev
```

## Dados

Nesta primeira versão, os dados ficam apenas no navegador (LocalStorage). Não há conta, sincronização em nuvem nem aconselhamento médico automatizado.

## Publicar no Vercel

Importe o repositório pelo painel do Vercel. O preset será detectado como Vite e o comando de build é `pnpm build`.
