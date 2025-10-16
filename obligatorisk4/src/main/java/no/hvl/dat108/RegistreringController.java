package no.hvl.dat108;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class RegistreringController {

    // GET: viser skjema
    @GetMapping("/paamelding")
    public String visSkjema() {
        return "paamelding_med_meldig"; 
    }

    // POST: mottar skjema-data og viser bekreftelse
    @PostMapping("/paamelding")
    public String taImotRegistrering(
            @RequestParam String fornavn,
            @RequestParam String etternavn,
            @RequestParam String mobilnummer,
            @RequestParam String gender,
            Model model) {

        // Legger data i model for å bruke i JSP
        model.addAttribute("fornavn", fornavn);
        model.addAttribute("etternavn", etternavn);
        model.addAttribute("mobilnummer", mobilnummer);
        model.addAttribute("kjonn", gender);

        return "paameldt";  
    }

    // GET: viser deltagerliste
    @GetMapping("/deltagerliste")
    public String visDeltagerliste() {
        return "deltagerliste";  
    }
}

