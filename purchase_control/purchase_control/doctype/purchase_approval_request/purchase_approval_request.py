# import frappe
# from frappe.model.document import Document
# from frappe import _


# class PurchaseApprovalRequest(Document):

#     def validate(self):
#         # Block editing after approval
#         if self.is_new():
#             return

#         old_status = frappe.db.get_value(
#             self.doctype,
#             self.name,
#             "status"
#         )

#         if old_status == "Approved":
#             frappe.throw(_("Approved Purchase Approval Requests cannot be edited."))

#     def before_save(self):
#         # Justification mandatory when High priority
#         if self.priority == "High" and not self.justification:
#             frappe.throw(_("Justification is mandatory for High priority requests."))


# @frappe.whitelist()
# def approve_request(par_name):
#     doc = frappe.get_doc("Purchase Approval Request", par_name)

#     # Role check (Frappe v15 compatible)
#     if "Purchase Manager" not in frappe.get_roles(frappe.session.user):
#         frappe.throw(
#             _("You are not allowed to approve this request."),
#             frappe.PermissionError
#         )

#     # Already approved check
#     if doc.status == "Approved":
#         frappe.throw(_("This request is already approved."))

#     # Justification check
#     if doc.priority == "High" and not doc.justification:
#         frappe.throw(_("Justification is required before approval."))

#     doc.status = "Approved"
#     doc.approved_by = frappe.session.user
#     doc.save(ignore_permissions=True)




import frappe
from frappe.model.document import Document
from frappe import _


class PurchaseApprovalRequest(Document):

    def validate(self):
        # Block editing after approval (except status transition)
        if not self.is_new():
            old_status = frappe.db.get_value(
                self.doctype,
                self.name,
                "status"
            )

            if old_status == "Approved" and self.status == old_status:
                frappe.throw(_("Approved Purchase Approval Requests cannot be edited."))

    def before_save(self):
        # Justification mandatory when High priority
        if self.priority == "High" and not self.justification:
            frappe.throw(_("Justification is mandatory for High priority requests."))


@frappe.whitelist()
def approve_request(par_name):
    doc = frappe.get_doc("Purchase Approval Request", par_name)

    # Role check
    if "Purchase Manager" not in frappe.get_roles(frappe.session.user):
        frappe.throw(
            _("You are not allowed to approve this request."),
            frappe.PermissionError
        )

    # Already approved
    if doc.status == "Approved":
        frappe.throw(_("This request is already approved."))

    # Justification check
    if doc.priority == "High" and not doc.justification:
        frappe.throw(_("Justification is required before approval."))

    doc.status = "Approved"
    doc.approved_by = frappe.session.user
    doc.save(ignore_permissions=True)
