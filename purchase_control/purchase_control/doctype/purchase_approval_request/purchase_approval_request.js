





// frappe.ui.form.on('Purchase Approval Request', {

//     refresh: function (frm) {

//         // Make Justification mandatory
//         frm.set_df_property('justification', 'reqd', 1);

//         // Lock form if Approved
//         if (frm.doc.status === 'Approved') {
//             frm.fields.forEach(field => {
//                 frm.set_df_property(field.df.fieldname, 'read_only', 1);
//             });
//             return;
//         }

//         // Show Approve button only for Purchase Manager
//         if (frappe.user.has_role('Purchase Manager')) {
//             frm.add_custom_button('Approve', () => {
//                 frappe.call({
//                     method: 'purchase_control.purchase_control.doctype.purchase_approval_request.purchase_approval_request.approve_request',
//                     args: {
//                         par_name: frm.doc.name
//                     },
//                     callback: function () {
//                         frm.reload_doc();
//                     }
//                 });
//             });
//         }
//     },

//     material_request: function (frm) {

//         if (!frm.doc.material_request) {
//             frm.set_value('total_amount', 0);
//             frm.set_value('priority', 'Low');
//             return;
//         }

//         frappe.call({
//             method: 'frappe.client.get',
//             args: {
//                 doctype: 'Material Request',
//                 name: frm.doc.material_request
//             },
//             callback: function (r) {
//                 if (!r.message || !r.message.items) return;

//                 let total = 0;
//                 let item_count = r.message.items.length;

//                 r.message.items.forEach(row => {
//                     total += flt(row.amount);
//                 });

//                 frm.set_value('total_amount', total);

//                 // Priority rules
//                 if (total > 100000 || item_count > 5) {
//                     frm.set_value('priority', 'High');
//                 } else {
//                     frm.set_value('priority', 'Low');
//                 }
//             }
//         });
//     }
// });







frappe.ui.form.on('Purchase Approval Request', {

    refresh(frm) {

    // Lock form if Approved
    if (frm.doc.status === 'Approved') {
        frm.disable_form();
        return;
    }

    // Do NOT show approve button for unsaved docs
    if (frm.is_new()) {
        return;
    }

   if (!frm.is_new() && frappe.user.has_role('Purchase Manager')) {
    frm.add_custom_button(__('Approve'), () => {
        frappe.call({
            method: 'purchase_control.purchase_control.doctype.purchase_approval_request.purchase_approval_request.approve_request',
            args: {
                par_name: frm.doc.name
            },
            callback() {
                frappe.show_alert(__('Approved successfully'));
                frm.reload_doc();
            }
        });
    });
}

    // Justification required only when priority is High
    frm.set_df_property(
        'justification',
        'reqd',
        frm.doc.priority === 'High'
    );
},


    priority(frm) {
        // Toggle justification requirement on priority change
        frm.set_df_property(
            'justification',
            'reqd',
            frm.doc.priority === 'High'
        );
    },

    material_request(frm) {

        if (!frm.doc.material_request) {
            frm.set_value('total_amount', 0);
            frm.set_value('priority', 'Low');
            return;
        }

        frappe.call({
            method: 'frappe.client.get',
            args: {
                doctype: 'Material Request',
                name: frm.doc.material_request
            },
            callback(r) {
                if (!r.message || !r.message.items) return;

                let total = 0;
                let item_count = r.message.items.length;

                r.message.items.forEach(row => {
                    total += flt(row.amount);
                });

                frm.set_value('total_amount', total);

                // Priority rules
                if (total > 100000 || item_count > 5) {
                    frm.set_value('priority', 'High');
                } else {
                    frm.set_value('priority', 'Low');
                }
            }
        });
    }
});
