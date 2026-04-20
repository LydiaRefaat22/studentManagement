import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class MyData {


  selectedData = new BehaviorSubject(null);
selectedData$ = this.selectedData.asObservable();

setSelected(value:any){
  this.selectedData.next(value);
}
  router:any=inject(Router)
private data = new BehaviorSubject<any>([]);
data$ = this.data.asObservable();

setData(value: any) {
  const myPData=this.data.value
  this.data.next([...myPData,value]);
}
deleteData(value:number){
  let myData=this.data.value;
  myData.splice(value,1);
}
setSelectedData(value:any){
this.selectedData.next(value);
this.router.navigate("/add-students");
}
updateData(index:number,element:any){
 let current=this.data.value;
 current[index]=element;
 this.data.next([...current])

}

}
