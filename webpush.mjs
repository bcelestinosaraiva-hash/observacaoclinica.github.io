import { notifyNewArticles } from "./scripts/push-notify.mjs";
await notifyNewArticles([{
    title: "O que é alimento perecível? Exemplos e como conservar",
    url: "https://observacaoclinica.com/nutricao/o-que-e-alimento-perecivel/",
    image: "https://observacaoclinica.com/img/alimento-perecivel-1200.webp"
}]);