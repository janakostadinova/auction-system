package org.bidwise.core.entity.dto;

import lombok.Getter;

@Getter
public class ProductRequest {
    private String name;
    private String description;
    private int price;
    private Long categoryId;
    private String username;
}
