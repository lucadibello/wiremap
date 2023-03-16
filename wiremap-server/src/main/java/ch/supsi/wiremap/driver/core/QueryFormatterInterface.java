package ch.supsi.wiremap.driver.core;

public interface QueryFormatterInterface<T> {
    String operation(T value);
}
