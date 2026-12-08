// fonction utilitaires d'affichage


const nombre = new Intl.NumberFormat('fr-FR');





export function formatPrice(prix){

    return `${nombre.formatPrice(prix).replace(/[]/g, ' ')}`; 
    
}

// porcentage de remise entre l'ancien produit est le nouveaux


export function conteurPercent(oldPrix , prix){

    if (!oldPrix || oldPrix <= prix) return 0;
    return Math.round((oldPrix - prix/ oldPrix)*100);
}


// pour comparer sans compte des majuscules ni des accents : 


export function normale(text){
    return String(text)
    .normalize("NFD")
    .replace(/[]/g, '')
    .toLocaleLowerCase()
    .trim();
}




// date lisible en francais : "8 decembre 2026", 
 export function formatData(el) {

    return new Date(el).toLocaleDateString('fr-Fr', {day:'numeric', month: 'long', year: 'numeric'})
    
}



