import { Component, OnInit } from '@angular/core';
import { IStudent } from '../../models/std';
import { StudentService } from '../../services/student.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
StdArr !: IStudent[]
  constructor(private studentservice : StudentService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.studentservice.fetchstudents()
    .subscribe({
      next : data =>{
        this.StdArr = data
      }
    })
  }
  onRemove(stdId : string){
    let config =  new MatDialogConfig()
    config.width = '300px'
    config.data = `Are You Sure ? You Want To Remove This Id ${stdId}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.studentservice.onstudentRemove(stdId)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)

        })
      }
    })
    
  }
  onEdit(std : IStudent){
    this.studentservice.Editstudentsubj$.next(std)

  }
  trackByFun(index : number, Student : IStudent){
    return Student.stdId
  }

}
