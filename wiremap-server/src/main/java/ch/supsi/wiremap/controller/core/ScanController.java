package ch.supsi.wiremap.controller.core;

import ch.supsi.wiremap.model.storage.Scan;
import ch.supsi.wiremap.service.ScanService;
import org.springframework.stereotype.Controller;

@Controller("scanController")
public class ScanController {

    private final ScanService scanService;

    public ScanController(ScanService scanService) {
        this.scanService = scanService;
    }

    public void save(Scan scan) {
        scanService.save(scan);
    }
}
