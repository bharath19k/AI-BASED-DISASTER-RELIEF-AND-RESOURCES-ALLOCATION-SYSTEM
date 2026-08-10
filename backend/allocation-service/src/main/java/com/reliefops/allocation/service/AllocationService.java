package com.reliefops.allocation.service;

import java.util.List;

import com.reliefops.allocation.dto.AllocationResponse;

public interface AllocationService {

    List<AllocationResponse> getResourceAllocations();

}