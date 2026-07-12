package com.example.thirudb.Service;

import com.example.thirudb.Reporsitory.studentReporsitory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.thirudb.Entity.student;

import java.util.List;

@Service
public class studentService {

    @Autowired
    studentReporsitory repo;

    public List<student> getAllStudent(){
        return repo.findAll();
    }

    public student saveStudent(student std){
        return repo.save(std);
    }

    public student updateStudent(student std){
        return repo.save(std);
    }

    public void deleteStudent(int id){
        repo.deleteById(id);
    }

}
