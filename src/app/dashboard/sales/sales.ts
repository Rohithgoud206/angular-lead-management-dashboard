import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup,Validators } from '@angular/forms';
import flatpickr from 'flatpickr';
import { FormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './sales.html',
  styleUrl: './sales.css'
})
export class Sales implements AfterViewInit {

  @ViewChild('dateRangeInput') dateRangeInput!: ElementRef;

  moduleName: string = '';

  filterForm!: FormGroup;
  assignmentForm!: FormGroup;
  createForm!: FormGroup;
  editForm!: FormGroup;

  selectedOrder: any;
  editingIndex: number = -1;
  // ===== INLINE ROW EDIT =====
expandedRowIndex: number | null = null;
rowEditData: any = {};
  // ===== TABLE EDIT MODE =====
isEditMode: boolean = false;
editableOrders: any[] = [];
    // 🔵 UPDATE AGGREGATE FORM
  updateAggregateForm!: FormGroup;
  orderIdError: string = '';

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {

    this.moduleName = this.route.snapshot.paramMap.get('type') || 'OMS';

    // 🔹 FILTER FORM
    this.filterForm = this.fb.group({
      rfoId: [''],
      phoneNumber: [''],
      startDate: [''],
      endDate: ['']
    });

    // 🔹 ASSIGNMENT FORM
    this.assignmentForm = this.fb.group({
      aggregate: [''],
      quantity: [''],
      crusher: [''],
      distance: [''],
      rate: [''],
      billAmount: [''],
      aggregatesAmt: [''],
      logisticsAmt: [''],
      reason: ['']
    });

    // 🔹 CREATE FORM
    this.createForm = this.fb.group({

  orderId: [
    '',
    [
      Validators.required,
      Validators.pattern('^[A-Za-z0-9_]+$')
    ]
  ],

  aggregate: ['', Validators.required],

  quantity: ['', Validators.required],

  createdOn: ['', Validators.required],

  status: ['REQUESTED', Validators.required],

  phoneNumber: [
    '',
    [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ]
  ]

});

    // 🔹 EDIT FORM
    this.editForm = this.fb.group({
      orderId: [''],
      aggregate: [''],
      quantity: [''],
      status: [''],
      phoneNumber: ['']
    });
    // 🔵 UPDATE AGGREGATE FORM
this.updateAggregateForm = this.fb.group({
  orderId: [''],
  aggregate: ['']
});
  }

  // 🔹 DATE RANGE PICKER
  ngAfterViewInit(): void {
    flatpickr(this.dateRangeInput.nativeElement, {
      mode: "range",
      dateFormat: "Y-m-d",
      onChange: (selectedDates) => {
        if (selectedDates.length === 2) {
          this.filterForm.patchValue({
            startDate: selectedDates[0],
            endDate: selectedDates[1]
          });
        }
      }
    });
  }
  submitTableEdit() {

  // Replace original data
  this.orders = [...this.editableOrders];

  // Refresh table
  this.filteredOrders = [...this.orders];

  // Disable edit mode
  this.isEditMode = false;
}

  // 🔹 DUMMY DATA
  orders = [
    { orderId: 'RFO_9413', aggregate: '10MM', quantity: 'Tractor', createdOn: '18-02-2026 02:45 PM', status: 'REQUESTED', phoneNumber: '917995758674' },
    { orderId: 'RFO_9047', aggregate: '10MM', quantity: '6wheel', createdOn: '11-02-2026 03:31 PM', status: 'ASSIGNED', phoneNumber: '919618454670' },
    { orderId: 'RFO_9040', aggregate: '10MM', quantity: 'Tractor', createdOn: '11-02-2026 03:02 PM', status: 'ASSIGNED', phoneNumber: '918989897979' },
    { orderId: 'RFO_9038', aggregate: '5MM', quantity: '6wheel', createdOn: '11-02-2026 02:59 PM', status: 'CANCELLED', phoneNumber: '918989897979' },
    { orderId: 'RFO_9035', aggregate: '5MM', quantity: '6wheel', createdOn: '11-02-2026 02:55 PM', status: 'ASSIGNED', phoneNumber: '918989897979' },
    { orderId: 'RFO_9026', aggregate: '5MM', quantity: 'Tractor', createdOn: '11-02-2026 02:26 PM', status: 'ASSIGNED', phoneNumber: '918989897979' }
  ];

  filteredOrders = [...this.orders];

  // 🔹 SEARCH
  search() {

    const { rfoId, phoneNumber, startDate, endDate } = this.filterForm.value;

    this.filteredOrders = this.orders.filter(order => {

      const matchRfo =
        !rfoId || order.orderId.toLowerCase().includes(rfoId.toLowerCase());

      const matchPhone =
        !phoneNumber || order.phoneNumber.includes(phoneNumber);

      let matchDate = true;

      const orderDateString = order.createdOn.split(' ')[0];
      const formatted = orderDateString.split('-').reverse().join('-');
      const orderDate = new Date(formatted);

      if (startDate) {
        matchDate = orderDate >= new Date(startDate);
      }

      if (endDate && matchDate) {
        matchDate = orderDate <= new Date(endDate);
      }

      return matchRfo && matchPhone && matchDate;
    });
  }

  clearFilters() {
    this.filterForm.reset();
    this.filteredOrders = [...this.orders];
  }

  // 🔹 ASSIGNMENT
  openAssignment(order: any) {

    this.selectedOrder = order;

    this.assignmentForm.patchValue({
      aggregate: order.aggregate,
      quantity: order.quantity
    });

    const modal = new bootstrap.Modal(
      document.getElementById('assignmentModal')
    );

    modal.show();
  }

  submitAssignment() {
    console.log('Assignment Submitted:', this.assignmentForm.value);
  }

  // 🔹 CREATE
  openCreateModal() {

    this.createForm.reset({
      status: 'REQUESTED'
    });

    const modal = new bootstrap.Modal(
      document.getElementById('createModal')
    );

    modal.show();
  }

  createOrder() {

  // ✅ STEP 1 — VALIDATION CHECK (ADD HERE)
  if (this.createForm.invalid) {
    this.createForm.markAllAsTouched();
    return;
  }

  // ✅ STEP 2 — GET FORM VALUES
  const formValue = this.createForm.value;

  // ✅ STEP 3 — FORMAT DATE
  const date = new Date(formValue.createdOn);

  const formattedDate =
    date.toLocaleDateString('en-GB').replace(/\//g, '-') +
    ' ' +
    date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });

  // ✅ STEP 4 — CREATE OBJECT
  const newOrder = {
    orderId: formValue.orderId,
    aggregate: formValue.aggregate,
    quantity: formValue.quantity,
    createdOn: formattedDate,
    status: formValue.status,
    phoneNumber: formValue.phoneNumber
  };

  // ✅ STEP 5 — STORE IN ARRAY
  this.orders.unshift(newOrder);
  this.filteredOrders = [...this.orders];

  // ✅ STEP 6 — CLOSE MODAL
  const modalElement = document.getElementById('createModal');
  const modal = bootstrap.Modal.getInstance(modalElement);
  modal?.hide();

}
  // 🔵 OPEN UPDATE AGGREGATE MODAL
openUpdateModal() {

  this.orderIdError = '';

  this.updateAggregateForm.reset();

  const modal = new bootstrap.Modal(
    document.getElementById('updateAggregateModal')
  );

  modal.show();
}

  // 🔹 EDIT
  openEditModal(order: any) {

    this.editingIndex = this.orders.indexOf(order);

    this.editForm.patchValue({
      orderId: order.orderId,
      aggregate: order.aggregate,
      quantity: order.quantity,
      status: order.status,
      phoneNumber: order.phoneNumber
    });

    const modal = new bootstrap.Modal(
      document.getElementById('editModal')
    );

    modal.show();
  }

  updateOrder() {

    if (this.editingIndex === -1) return;

    const updatedData = this.editForm.value;

    this.orders[this.editingIndex] = {
      ...this.orders[this.editingIndex],
      ...updatedData
    };

    this.filteredOrders = [...this.orders];

    const modalElement = document.getElementById('editModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal?.hide();
  }

  // 🔹 DELETE
  deleteOrder(order: any) {

    const confirmDelete = confirm('Are you sure you want to delete this order?');
    if (!confirmDelete) return;

    this.orders = this.orders.filter(o => o !== order);
    this.filteredOrders = [...this.orders];
  }
  enableTableEdit() {

  // Enable edit mode
  this.isEditMode = true;

  // Create editable copy of orders
  this.editableOrders =
    this.orders.map(order => ({ ...order }));
}
  // 🔵 UPDATE AGGREGATE USING ORDER ID
submitAggregateUpdate() {

  const { orderId, aggregate } =
    this.updateAggregateForm.value;

  // Find order using Order ID (Primary Key)
  const order = this.orders.find(
    o => o.orderId === orderId
  );

  // ❌ Invalid Order ID
  if (!order) {
    this.orderIdError = 'Invalid Order ID';
    return;
  }

  // ❌ Aggregate not selected
  if (!aggregate) {
    this.orderIdError = 'Please select aggregate';
    return;
  }

  // ✅ Update aggregate
  order.aggregate = aggregate;

  // Refresh table
  this.filteredOrders = [...this.orders];

  // Close modal
  const modalElement =
    document.getElementById('updateAggregateModal');

  const modal =
    bootstrap.Modal.getInstance(modalElement);

  modal?.hide();
}
   openRowEdit(order: any, index: number) {

  // toggle open/close
  if (this.expandedRowIndex === index) {
    this.expandedRowIndex = null;
    return;
  }

  this.expandedRowIndex = index;

  // create safe copy
  this.rowEditData = { ...order };
}
saveRowEdit(index: number) {

  this.orders[index] = {
    ...this.orders[index],
    ...this.rowEditData
  };

  // refresh table
  this.filteredOrders = [...this.orders];

  // close row
  this.expandedRowIndex = null;
}
cancelRowEdit() {
  this.expandedRowIndex = null;
}

}