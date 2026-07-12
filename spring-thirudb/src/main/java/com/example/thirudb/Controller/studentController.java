package com.example.thirudb.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.thirudb.Service.studentService;
import com.example.thirudb.Entity.student;

import java.util.List;

@RestController
@CrossOrigin (origins="http://localhost:5173")
@RequestMapping("/students")
public class studentController {

    @Autowired
    studentService service;

    @GetMapping
    public List<student> getStudent(){
        return service.getAllStudent();
    }

    @PostMapping
    public student addStudent(@RequestBody student std){
        return service.saveStudent(std);
    }

    @PutMapping("/{id}")
    public student updateStudent(@PathVariable int id, @RequestBody student std){
        std.setId(id);
        return service.updateStudent(std);
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable int id){
        service.deleteStudent(id);
    }
}
