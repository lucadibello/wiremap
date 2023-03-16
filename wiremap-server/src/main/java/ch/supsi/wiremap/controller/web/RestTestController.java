package ch.supsi.wiremap.controller.web;

import ch.supsi.wiremap.controller.core.HostController;
import ch.supsi.wiremap.controller.core.PcapController;
import ch.supsi.wiremap.controller.core.ReportController;
import ch.supsi.wiremap.controller.core.ScanController;
import ch.supsi.wiremap.exception.PcapReadException;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.storage.Scan;
import ch.supsi.wiremap.repository.HostRepository;
import ch.supsi.wiremap.repository.ScanRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Date;

@RestController
public class RestTestController {

    private final PcapController pcapController;
    private final ReportController reportController;
    private final ScanController scanController;
    private final HostController hostController;

    public RestTestController (PcapController pcapController, ReportController reportController,
                               ScanController scanController, HostController hostController) {
        this.pcapController = pcapController;
        this.reportController = reportController;
        this.scanController = scanController;
        this.hostController = hostController;
    }

    // Get mapping only for authorization testing
    @GetMapping("/pcap")
    public Scan test() throws PcapReadException {
        // Read pcap file + register time elapsed
        Date startTime = new Date();
        final EthernetPcap pcap = pcapController.readEthernetPcap("pcap/sample.pcap");
        Date endTime = new Date();

        // Compute report
        PcapReport report = reportController.computeReport(pcap);
        report.setStartTime(startTime);
        report.setEndTime(endTime);

        // Generate a Scan object from report
        Scan scan = reportController.generateScan(report);

        // Save scan + related hosts
        scanController.save(scan);
        hostController.saveAll(scan.getHosts());

        // Return scan results
        return scan;
    }
}
