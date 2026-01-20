import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  getEmployees() {
    return [
      {id: 101, firstname: 'Frederick', lastname: 'Secolles', email: 'fredsecolles@gmail.com'},
      {id: 102, firstname: 'Raphael', lastname: 'Altares', email: 'raphael@gmail.com'},
      {id: 103, firstname: 'David', lastname: 'Tulio', email: 'david@gmail.com'},
      {id: 104, firstname: 'Ryu', lastname: 'Hirofumi', email: 'Ryu@gmail.com'},
      {id: 105, firstname: 'Julien Michael', lastname: 'Punsalan', email: 'jppunsalan1@student.hau.edu.ph'}
    ];
  }
}
