# <img src="web/src/assets/images/logo.png" width="46" height="46"> Paste TMP Files

> :cyclone: *Copy-paste anything, then get it from anywhere*

Cole ou arraste arquivos, receba um **ID + link** e baixe esses arquivos de
qualquer lugar informando o ID. Útil para passar um arquivo rápido de um
dispositivo para outro.

![interface](readme_imgs/interface.png)

Stack: **React** (front-end) + **Node/Express** com **Knex** e **SQLite**
(back-end).

## :rocket: Como rodar

Precisa de **Node.js**. Abra dois terminais.

**1. Servidor** (pasta `server/`):

```sh
cd server
npm install
npm run knex:migrate   # cria o banco
npm start              # sobe a API em http://localhost:3333
```

**2. Front-end** (pasta `web/`):

```sh
cd web
npm install
npm start              # abre http://localhost:3000
```

> O projeto foi feito com Yarn na época; os comandos acima usam npm, mas
> `yarn` também funciona.

## :abcd: Como funciona

1. Suba o **servidor** e depois o **front-end**, em terminais separados.
2. Abra `http://localhost:3000`.
3. Arraste arquivos para a área de drop (até **5 MB** no total) e clique em
   **Paste it**. Você recebe um **ID** de 10 caracteres e um link.
4. Em qualquer dispositivo, informe esse ID no campo **Files Id** (ou acesse
   `/paste/<id>`) para listar e **baixar** os arquivos.

## :v: Quer ajudar?

- Faça um fork
- Dê uma star no projeto
- Compartilhe com outras pessoas

**Obrigado, aproveite** :wink:
