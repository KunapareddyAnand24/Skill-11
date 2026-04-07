package com.example.crudapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.crudapp.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}
