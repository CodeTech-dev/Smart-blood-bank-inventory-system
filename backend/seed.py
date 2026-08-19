# import psycopg2
# import random
# import os
# from datetime import datetime, timedelta
# from dotenv import load_dotenv

# load_dotenv()

# DATABASE_URL = os.getenv("DATABASE_URL")

# # ── Data options ──────────────────────────────────────────────
# BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
# COMPONENTS = ["Whole Blood", "FFP"]
# WARDS = ["Emergency", "ICU", "Maternity", "Surgical", "Paediatrics", "Medical"]
# INDICATIONS = [
#     "Anaemia", "Surgical Blood Loss", "Trauma / Haemorrhage",
#     "Haematological Disorder", "Obstetric Emergency",
#     "Neonatal Transfusion", "Other"
# ]
# STATUSES = ["Completed", "Completed", "Completed", "Issued", "Issued"]
# LOGGERS = ["AO", "BK", "CM", "DN", "EF", "GH"]
# DOCTORS = ["Dr. Mensah", "Dr. Asante", "Dr. Boateng", "Dr. Owusu", "Dr. Agyei"]

# def get_skip_chance(blood_group: str, component: str) -> int:
#     if component == "FFP":
#         if blood_group in ("O+", "A+"):
#             return 40
#         elif blood_group in ("B+", "AB+"):
#             return 55
#         else:
#             return 70
#     else:  # Whole Blood
#         if blood_group in ("O+", "A+"):
#             return 15
#         elif blood_group in ("B+", "AB+"):
#             return 25
#         elif blood_group in ("O-", "A-"):
#             return 40
#         else:
#             return 60


# def get_units_used(blood_group: str, component: str) -> int:
#     if component == "Whole Blood" and blood_group in ("O+", "A+"):
#         return random.randint(5, 10)
#     elif component == "Whole Blood":
#         return random.randint(3, 6)
#     elif component == "FFP" and blood_group in ("O+", "A+"):
#         return random.randint(3, 6)
#     else:
#         return random.randint(1, 3)


# def seed():
#     conn = psycopg2.connect(DATABASE_URL)
#     cur = conn.cursor()

#     today = datetime.today()
#     start_date = today - timedelta(days=90)

#     patient_counter = 1000
#     inserted = 0
#     skipped = 0

#     current_date = start_date
#     while current_date < today:
#         for bg in BLOOD_GROUPS:
#             for comp in COMPONENTS:
#                 skip_chance = get_skip_chance(bg, comp)
#                 if random.randint(0, 99) <= skip_chance:
#                     skipped += 1
#                     continue

#                 units_used = get_units_used(bg, comp)
#                 units_req = max(units_used, random.randint(5, 20))

#                 hour = random.randint(0, 23)
#                 minute = random.randint(0, 59)
#                 dt = current_date.replace(
#                     hour=hour, minute=minute, second=0, microsecond=0
#                 )
#                 dt_str = dt.strftime("%Y-%m-%dT%H:%M")

#                 patient_counter += 1

#                 cur.execute("""
#                     INSERT INTO transfusions (
#                         "patientId", "bloodGroup", component,
#                         "unitsUsed", "unitsRequested", "dateTime",
#                         ward, "clinicalIndication",
#                         status, "loggedBy", doctor
#                     ) VALUES (
#                         %s, %s, %s,
#                         %s, %s, %s,
#                         %s, %s,
#                         %s, %s, %s
#                     )
#             """, (
#                 f"PAT-{patient_counter}",
#                 bg,
#                 comp,
#                 units_used,
#                 units_req,
#                 dt_str,
#                 random.choice(WARDS),
#                 random.choice(INDICATIONS),
#                 random.choice(STATUSES),
#                 random.choice(LOGGERS),
#                 random.choice(DOCTORS) if random.random() > 0.3 else None
#             ))
#                 inserted += 1
#         current_date += timedelta(days=1)

#     conn.commit()
#     cur.close()
#     conn.close()

#     print(f"Done. Inserted: {inserted} records. Skipped: {skipped} combinations.")


# if __name__ == "__main__":
#     seed()