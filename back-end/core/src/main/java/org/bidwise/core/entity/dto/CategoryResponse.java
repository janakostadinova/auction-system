package org.bidwise.core.entity.dto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@Getter
@Setter
public class CategoryResponse {
    private Long id;
    private String name;
    private CategoryResponse parentCategory;
}
