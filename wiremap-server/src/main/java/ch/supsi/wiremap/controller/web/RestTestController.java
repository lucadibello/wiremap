package ch.supsi.wiremap.controller.web;

import ch.supsi.wiremap.controller.core.*;
import ch.supsi.wiremap.exception.PacketHypertableInsertException;
import ch.supsi.wiremap.exception.PcapReadException;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.storage.Scan;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Date;
import java.util.List;

@RestController
public class RestTestController {

    private final PcapController pcapController;
    private final ReportController reportController;
    private final ScanController scanController;
    private final HostController hostController;
    private final PacketController packetController;

    public RestTestController (PcapController pcapController, ReportController reportController,
                               ScanController scanController, HostController hostController, PacketController controller) {
        this.pcapController = pcapController;
        this.reportController = reportController;
        this.scanController = scanController;
        this.hostController = hostController;
        this.packetController = controller;
    }

    // Get mapping only for authorization testing
    @GetMapping("/pcap")
    public Scan test() throws PcapReadException, PacketHypertableInsertException {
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

        // Save each network host's packets into packets hypertable
        packetController.savePackets(hostController.extractPackets(report.getNetworkHosts()));

        // Return scan results
        return scan;
    }
}
