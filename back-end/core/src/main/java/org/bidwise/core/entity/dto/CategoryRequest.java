package org.bidwise.core.entity.dto;

import lombok.Getter;

@Getter
public class CategoryRequest {
    private String name;
    private Long parentCategoryId;
}
