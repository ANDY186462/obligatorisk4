package no.hvl.dat108;
public class Person {

	private String fornavn;
	private String etternavn;
	private String mobilnummer;
	private String passord;
	private String kjonn;
	
	public Person(String fornavn, String etternavn, String mobilnummer, String passord, String kjonn) {
		this.fornavn=fornavn;
		this.etternavn=etternavn;
		this.mobilnummer=mobilnummer;
		this.passord=passord;
		this.kjonn=kjonn;
		
	}

	public String getFornavn() {
		return fornavn;
	}


	public void setFornavn(String fornavn) {
		this.fornavn = fornavn;
	}


	public String getEtternavn() {
		return etternavn;
	}


	public void setEtternavn(String etternavn) {
		this.etternavn = etternavn;
	}


	public String getMobilnummer() {
		return mobilnummer;
	}


	public void setMobilnummer(String mobilnummer) {
		this.mobilnummer = mobilnummer;
	}


	public String getPassord() {
		return passord;
	}


	public void setPassord(String passord) {
		this.passord = passord;
	}
	
	public String getKjonn() {
		return kjonn;
	}


	public void setKjonn(String kjonn) {
		this.kjonn = kjonn;
	}
}