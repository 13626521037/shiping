package com.example.shipin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class RoleCloneDTO {
    @NotNull
    private Long sourceRoleId;

    @NotBlank
    private String name;

    private String description;

    public Long getSourceRoleId() { return sourceRoleId; }

    public void setSourceRoleId(Long sourceRoleId) { this.sourceRoleId = sourceRoleId; }

    public String getName() { return name; }

    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }

    public void setDescription(String description) { this.description = description; }
}
