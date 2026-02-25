import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { DashboardHome } from './dashboard/dashboardhome/dashboardhome';
import { Aggregates } from './dashboard/aggregates/aggregates';
import { Bricks } from './dashboard/bricks/bricks';
import { Sales } from './dashboard/sales/sales';
import { ESales } from './dashboard/e-sales/e-sales';
import { PartnerWorkbook } from './dashboard/partner-workbook/partner-workbook';
import { Branches } from './dashboard/branches/branches';
import { Telecaller } from './dashboard/telecaller/telecaller';
export const routes: Routes = [

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    component: Dashboard,
    children: [

      { path: '', component: DashboardHome },

      // ================= AGGREGATES =================
      {
        path: 'aggregates',
        component: Aggregates,
        children: [
          {
            path: 'oms',
            children: [
              { path: 'e-sales', component: ESales },
              { path: 'sales', component: Sales }
            ]
          },
          {
            path: 'onboarding',
            children: [
              { path: 'partner-workbook', component: PartnerWorkbook },
              { path: 'branches', component: Branches }
            ]
          },
          {
     path:'support',
     children:[
    {
      path:'telecaller',
      component:Telecaller
    }
  ]
   }
        ]
      },

      // ================= BRICKS =================
      {
        path: 'bricks',
        component: Bricks,
        children: [
          {
            path: 'oms',
            children: [
              { path: 'e-sales', component: ESales },
              { path: 'sales', component: Sales }
            ]
          },
          {
            path: 'onboarding',
            children: [
              { path: 'partner-workbook', component: PartnerWorkbook },
              { path: 'branches', component: Branches }
            ]
          }
        ]
      }

    ]
  }

];