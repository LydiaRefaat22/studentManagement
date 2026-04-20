import { Component, HOST_TAG_NAME } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Students } from './features/students/students';
import { AddStudent } from './features/add-student/add-student';
import { StudentDetails } from './features/student-details/student-details';

export const routes: Routes = [
  {path:"",redirectTo:"home",pathMatch:"full"},
  {path:"home", component:Home},
  {path:"students",component:Students},
  {path:"add-students",component:AddStudent,},
  {path:`student-details/:id`,component:StudentDetails},

];
