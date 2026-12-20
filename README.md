# SK STREAMING — base técnica v2

Base inicial para evoluir a plataforma web + Android + iPhone.

## Estrutura
- `web/`: Next.js + TypeScript, página inicial responsiva e interface demonstrativa.
- `mobile/`: Expo / React Native, estrutura inicial Android/iOS.
- `database/`: rascunho inicial de entidades SQL para orientar o backend.
- `docs/`: decisões técnicas e próximos passos.

## Requisitos
- Node.js 20+
- npm
- Para mobile: Expo Go ou simuladores Android/iOS

## Executar a web
```bash
cd web
npm install
npm run dev
```
Abra http://localhost:3000.

## Executar o app
```bash
cd mobile
npm install
npx expo start
```

## Importante
Este pacote é um scaffold de desenvolvimento, não uma plataforma pronta para produção.
Ainda não inclui autenticação real, banco conectado, transmissão ao vivo, chat em tempo real,
pagamentos/Pix, carteira, moderação operacional, painel administrativo seguro ou publicação nas lojas.
Não configure DNS ainda. Primeiro publique um ambiente de teste e valide o domínio na hospedagem.
