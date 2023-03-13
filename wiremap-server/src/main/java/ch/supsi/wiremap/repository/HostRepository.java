package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.model.storage.Host;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HostRepository extends JpaRepository<Host, Integer> {
}
