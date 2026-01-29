package com.example.shipin.common;

import java.util.List;

public class PageResult<T> {
    private Long total;
    private List<T> rows;

    public Long getTotal() { return total; }
    public void setTotal(Long total) { this.total = total; }
    public List<T> getRows() { return rows; }
    public void setRows(List<T> rows) { this.rows = rows; }

    public static <T> PageResult<T> of(Long total, List<T> rows) {
        PageResult<T> result = new PageResult<>();
        result.setTotal(total);
        result.setRows(rows);
        return result;
    }
}
