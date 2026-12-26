import { notifyNewArticles } from "./scripts/push-notify.mjs";
await notifyNewArticles([{
    title: "Pode congelar ovo cozido? Veja o que muda",
    url: "https://observacaoclinica.com/nutricao/pode-congelar-ovo-cozido/",
    image: "https://observacaoclinica.com/img/ovo-congelado-1200.webp"
}]);