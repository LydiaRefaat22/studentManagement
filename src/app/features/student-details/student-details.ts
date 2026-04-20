import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MyData } from '../../service/my-data';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly myData = inject(MyData);

  id = this.route.snapshot.paramMap.get('id')!;

  student$ = this.myData.data$.pipe(
    map((students: any[] = []) => students.find((s) => s.id == this.id)),
  );
}
