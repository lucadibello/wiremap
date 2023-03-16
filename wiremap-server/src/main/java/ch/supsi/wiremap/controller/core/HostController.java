package ch.supsi.wiremap.controller.core;


import ch.supsi.wiremap.model.storage.Host;
import ch.supsi.wiremap.service.HostService;
import org.springframework.stereotype.Controller;

@Controller("hostController")
public class HostController {

    private final HostService hostService;

    public HostController(HostService hostService) {
        this.hostService = hostService;
    }

    public void saveAll(Iterable<Host> iterable) {
        hostService.saveAll(iterable);
    }
}
