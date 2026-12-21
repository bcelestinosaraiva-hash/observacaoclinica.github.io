import { notifyNewArticles } from "./scripts/push-notify.mjs";
await notifyNewArticles([{
    title: "Como lavar as mãos antes de cozinhar",
    url: "https://observacaoclinica.com/saude/como-lavar-as-maos-antes-de-cozinhar/",
    image: "https://observacaoclinica.com/img/lavar-mao-1200.webp"
}]);