

// categoris afficher dans l'accueil est dans la boutique


export const categories = [

    { id: 'mode', label: 'Mode', emoji: '👗', hue: 330 },
    { id: 'tech', label: 'High-Tech', emoji: '🎧', hue: 225 },
    { id: 'maison', label: 'Maison', emoji: '🛋', hue: 28 },
    { id: 'beaute', label: 'Beauté', emoji: '💄', hue: 350 },
    { id: 'sport', label: 'Sport', emoji: '⚽', hue: 150 },
    { id: 'livres', label: 'Livres', emoji: '📚', hue: 265 },
   

]

// livraison offert a partire de ce montant en fcfa sinon frais fixes.



export const free_shipping = 50000;
export const shipping_fee = 2000;



// codes promo : percent  >> = reduction en % << freeshipping >> = livraison offert.



export const coupon = {
    myShop : {type : "percent", value: 10 , label : "10 de reduction"},

    livraison: {type: "freesgipping", label: "livraison offert"}
}


//ville de livraison
export const city = ["paris", "lyon", "bordeaux", "lille ", "marseille", "nantes", "nice"];


// mode de paiment



export const paiment_methode = [
    {id: 'cash', label: 'paiment a la livraison'},
    {id: 'wave', label: 'paiment a la livraison'},
    {id: 'orange', label: 'paiment a la livraison'},
    {id: 'paypal', label: 'paiment a la livraison'},
];



//taille d'une page de resultas dans la boutique 


export const page_size = 8; 










