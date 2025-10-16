<!DOCTYPE html>
<html lang="no">
<head>
	<link href="${pageContext.request.contextPath}/css/simple.css" rel="stylesheet" type="text/css" />
	<script src="${pageContext.request.contextPath}/js/deltager.js" defer></script>

 
	<title>Påmelding til Fest</title>
</head>

<body>
	<h1>Påmelding</h1>
	<p style="color:red;">Påmeldingsdetaljer er ugyldige</p>

	<!-- Jeg har fjernet alt som har med form og input å gjøre,
		 siden dette er pensum. Her får dere sette opp skjemaet
		 selv. Lykke til.
	-->
	<form action="paamelding" method="post">
		<fieldset>
		Fornavn: <input type="text" name="fornavn"><p>
		Etternavn: <input type="text" name="etternavn"><p>
		Mobilnummer: <input type="text" name="mobilnummer"><p>
		Passord: <input type="password" name="passord"><p>
		Gjenta passord: <input type="password" name="passordIgjen"><p>
		Kjønn:<p>
			<div id = "genderForm">
			<label><input type="radio" name="gender" value="mann"> Mann</label> <label><input type="radio" name="gender" value="dame"> Kvinne</label>
			</div><br>		
		<button id="registrerBtn" type="button"> Meld meg på! </button>
		</fieldset>
	</form>

	
</body>
</html>