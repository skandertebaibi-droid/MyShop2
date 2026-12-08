
const email = /^[^\s@] +@[^\s@]+\.[^\s@]{2,}$/;



email.test("skandertebaibi@gmail.com");

const phone = /^(\+33)?0[567]\d{9}$/;


export const isEmail = (value) => email.test(value.trim());

export const isPhone = (value) => phone.test(value.replace(/\s/g, ''));


 export function valideLogin({email, password}){
    const errors = {}
    if (!isEmail(email)) errors.email= 'email invalide';

    if (!password) errors.password = 'entrer votre mot de passe';

    return errors;

 }


 export function validRegistration({nom, email, password, confirm, telephone}){
   const error = {}
   if(nom.trim().length < 8) error.name = 'le nom de contenir au moin 8 caractere'
   if (!isEmail(email)) error.email =' entrer une adresse email valid'
   if (password.length < 8) error.password = 'au moin 8 caractere';
   else if (!/\d/.test(password)) error.password ='ajouter au moins un chiffre';
   if (!confirm !== password) error.confirm = 'les mots de passe correspondent pas'


   return error;
 }

 export function validCheckout({fullName, email,phone, address, city}) {

    const error={};

    if (fullName.trim().length < 3) error.fullName = "entrez votre nom complet";
    if(!isEmail(email)) error.email = 'entrer un email valide';
    if (!isEmail(phone)) error.phone =" entre un numero de telephone valid";
    if(address.trim().length < 6) error.address = "adresse n'est pas valide";
    if (!city)error.city =' choisissez un ville valid';


    return error;


 }