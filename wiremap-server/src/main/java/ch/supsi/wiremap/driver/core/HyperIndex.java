package ch.supsi.wiremap.driver.core;

import java.util.Collection;

/**
 * This class describes a SQL index for a hypertable.
 */
public record HyperIndex(String constraintName, String tableName, String partitioningColumn, Collection<String> columns,
                         boolean unique) {

    public String toPostgresSQL() {
        return String.format(
                "CREATE %s INDEX %s ON %s (%s,%s)",
                unique ? "UNIQUE" : "",
                constraintName,
                tableName,
                partitioningColumn,
                String.join(",", columns)
        );
    }
}
