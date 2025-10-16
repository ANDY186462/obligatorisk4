class DeltagerManager	{
	#root
	#fornavn
	#etternavn
	#mobilnummer
	#passord	
	#passordIgjen
	#deltagere;
	#registrerBtn;

	constructor(root){
		this.#root=root;
		this.#fornavn = root.querySelector("#fornavn");
		this.#etternavn = root.querySelector("#etternavn");
		this.#mobilnummer = root.querySelector("#mobilnummer");
		this.#passord = root.querySelector("#passord");
		this.#passordIgjen = root.querySelector("#passordIgjen")
		this.#registrerBtn = root.querySelector('#registrering button');
		
		this.#deltagere= [];
		
		
		this.#registrerBtn.addEventListener('click', () => this.registrerDeltager());

	}
	registrerDeltager() {
	        // Lokale variabler for verdiene fra input-feltene
	        let fornavn = this.#fornavn.value;
			let etternavn = this.#etternavn.value;
			let mobilnummer = this.#mobilnummer.value;
	        let passord = this.#passord.value;
			let passordIgjen = this.#passordIgjen.value;
			const valgtKjonn = document.querySelector('input[name="gender"]:checked');

	        // Hvis noen av disse variablene mangler, skal metoden ikke skje
	        if (!fornavn || !etternavn || !mobilnummer || !passord || !passordIgjen || !valgtKjonn){	
					alert("Alle felt må fylles ut før registrering.");
			       return;
			   };
			
			const bruktMobilnummer = this.#deltagere.some(s => s.mobilnummer === mobilnummer);
					if(bruktMobilnummer){
						this.#mobilnummer.setCustomValidity("Mobilnummer allerde regisrert");
									this.#mobilnummer.reportValidity(); // Viser feilmelding i nettleser
									this.#mobilnummer.focus();
									return;
								}else{
									this.#mobilnummer.setCustomValidity("");
						}
					if(mobilnummer.length != 8){
						this.#mobilnummer.setCustomValidity("Mobilnummeret må være nøyaktig 8 sifre");
						this.#mobilnummer.reportValidity();
					this.#mobilnummer.focus();
						return;
					}else{
						this.#mobilnummer.setCustomValidity("");
					}
					
					const mobilnummerSjekk = /^[0-9]+$/

					if(!mobilnummerSjekk.test(mobilnummer)){
						this.#mobilnummer.setCustomValidity("Vennligst skriv 8 sifre");
						this.#mobilnummer.reportValidity(); // Viser feilmelding i nettleser
						this.#mobilnummer.focus();
						return;
					}else{
						this.#mobilnummer.setCustomValidity("");
					}
			
			if(2 > fornavn.length || fornavn.length > 20){
				this.#fornavn.setCustomValidity("Fornavn må være mellom 2 og 20 tegn")
				this.#fornavn.reportValidity();
				this.#fornavn.focus
				return;
				}else{
				this.#fornavn.setCustomValidity("");	
			}
			if(2 > etternavn.length || etternavn.length > 20){
				this.#etternavn.setCustomValidity("Etternavn må være mellom 2 og 20 tegn")
				this.#etternavn.reportValidity();
				this.#etternavn.focus();
					return;
				}else{
					this.#etternavn.setCustomValidity("");
				}
											
			const fornavnSjekk = /^[A-Za-zÆØÅæøå]+([ -][A-Za-zÆØÅæøå]+)*$/;
			
			if(!fornavnSjekk.test(fornavn)){
				this.#fornavn.setCustomValidity("Tillate tegn er kun bokstaver, mellomrom og enkel bindestrek mellom delnavn");
				this.#fornavn.reportValidity(); // Viser feilmelding i nettleser
				this.#fornavn.focus();
				return;
			}else{
				this.#fornavn.setCustomValidity("");
			}
			
	        // Gjør hver del av navnet til stor forbokstav
	        fornavn = fornavn
	            .toLowerCase()
	            .split(/(\s+|-)/)
	            .map(del => /^[A-Za-zÆØÅæøå]+$/.test(del) ? del.charAt(0).toUpperCase() + del.slice(1) : del)
	            .join('')

			const etternavnSjekk = /^[A-Za-zÆØÅæøå]+(-[A-Za-zÆØÅæøå]+)*$/;
							
							if(!etternavnSjekk.test(etternavn)){
								this.#etternavn.setCustomValidity("Tillate tegn er kun bokstaver, mellomrom og enkel bindestrek mellom delnavn");
								this.#etternavn.reportValidity(); // Viser feilmelding i nettleser
								this.#etternavn.focus();
								return;
							}else{
								this.#etternavn.setCustomValidity("");
							}
							
					        // Gjør hver del av navnet til stor forbokstav
					        etternavn = etternavn
					            .toLowerCase()
					            .split(/(\s+|-)/)
					            .map(del => /^[A-Za-zÆØÅæøå]+$/.test(del) ? del.charAt(0).toUpperCase() + del.slice(1) : del)
					            .join('');
				
			//Passordet må være over 5 tegn
			if(passord.length < 5){
				this.#passord.setCustomValidity("Passordet må være minst 5 tegn langt!");
				 this.#passord.reportValidity();
				 this.#passord.focus();
				return;
			}else{
				this.#passord.setCustomValidity("");
			}
								
			//Passordene må vær like		
			if (passord && passordIgjen) {
			  if (passordIgjen !== passord) {
				this.#passord.setCustomValidity("Passordene må være like!");
				        this.#passord.reportValidity();
				        this.#passord.focus();
			    return;
			  }else{
				this.#passord.setCustomValidity(""); 
			}
					
	        // Legger til deltageren i arrayen
	        this.#deltagere.push({kjonn: valgtKjonn.value, fornavn, etternavn, mobilnummer });
				
	   
	        // Tømmer input-feltene etter registrering    
			this.#fornavn.value = '';
			this.#etternavn.value = '';
			this.#mobilnummer.value = '';
			this.#passord.value = '';
			this.#passordIgjen.value = '';
		//	this.#kjonn.value = '';

	        // Gi fokus til fornavn-feltet igjen
	        this.#fornavn.focus();
			alert(`${fornavn} ${etternavn} er nå registrert!`);

	    }
}
}
