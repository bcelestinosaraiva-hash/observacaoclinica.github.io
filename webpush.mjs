import { notifyNewArticles } from "./scripts/push-notify.mjs";
await notifyNewArticles([{
    title: "Água que ficou destampada durante a noite: pode beber?",
    url: "https://observacaoclinica.com/saude/agua-destampada-durante-a-noite//",
    image: "https://observacaoclinica.com/img/agua-destampada-1200.webp"
}]);