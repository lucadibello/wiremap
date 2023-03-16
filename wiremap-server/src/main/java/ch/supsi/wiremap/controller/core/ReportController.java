package ch.supsi.wiremap.controller.core;

import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.storage.Scan;
import ch.supsi.wiremap.service.ReportService;
import org.springframework.stereotype.Controller;

@Controller("reportController")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    public PcapReport computeReport(EthernetPcap pcap) {
        return reportService.computeReport(pcap);
    }

    public Scan generateScan(PcapReport report) {
        return reportService.generateScan(report);
    }
}
