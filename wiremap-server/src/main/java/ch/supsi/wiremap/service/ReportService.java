package ch.supsi.wiremap.service;

import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.storage.Scan;
import ch.supsi.wiremap.repository.PcapReportRepository;
import org.springframework.stereotype.Service;

@Service("reportService")
public class ReportService {

    private final PcapReportRepository pcapReportRepository;

    public ReportService() {
        this.pcapReportRepository = new PcapReportRepository();
    }

    public PcapReport computeReport(EthernetPcap pcap) {
        return pcapReportRepository.computeReport(pcap);
    }

    public Scan generateScan(PcapReport report) {
        return pcapReportRepository.generateScan(report);
    }
}
