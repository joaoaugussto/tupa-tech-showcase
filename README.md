# Tupã Tech

Site da Tupã Tech: hero, sobre, vitrine 3D dos sistemas, diferenciais e contato.

## Rodar no computador

Precisa do [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

## Antes de enviar

```sh
bun run lint
bun run test
bun run build
```

O build gera o site pronto em `dist/client`. A hospedagem (Netlify ou Vercel) roda isso sozinha a cada envio para `main`.
