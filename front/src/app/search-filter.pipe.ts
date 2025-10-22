import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter',
  standalone: true
})
export class SearchFilterPipe implements PipeTransform {

  transform(list: any[], filterText: string): any {
    if (!list || !Array.isArray(list)) return [];
    if (!filterText) return list;
    
    filterText = filterText.toLowerCase();
    return list.filter(item => {
      // Check for employee name
      if (item.nomEmploye) {
        return item.nomEmploye.toLowerCase().includes(filterText);
      }
      // Check for department name
      if (item.nomDepartement) {
        return item.nomDepartement.toLowerCase().includes(filterText);
      }
      return false;
    });
  }


}
