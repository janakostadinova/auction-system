package org.bidwise.core.entity.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Setter
@Getter
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private int price;
    private String categoryName;
    private byte[] image;
    private String userOwner;
    private LocalDateTime timeOfStart;
}
