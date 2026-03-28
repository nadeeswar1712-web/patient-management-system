"""
Comprehensive seed data script for the Patient Appointment Management System.
Run with: python manage.py shell < seed_data.py
"""

import random
import datetime
from django.contrib.auth import get_user_model
from patients.models import Patient
from doctors.models import Doctor
from appointments.models import Appointment
from django.utils import timezone

User = get_user_model()

print("=" * 60)
print("  Seeding Database with Realistic Mock Data")
print("=" * 60)

# ─────────────────────────────────────────────────────────────
# 1. ADMIN USER
# ─────────────────────────────────────────────────────────────
admin_user, created = User.objects.get_or_create(
    username="admin",
    defaults={
        "email": "admin@cityhealthclinic.com",
        "first_name": "System",
        "last_name": "Administrator",
        "role": User.Role.ADMIN,
        "phone": "+1-555-000-0001",
    }
)
if created:
    admin_user.set_password("Admin123!")
    admin_user.save()
    print("✓ Admin user created (admin / Admin123!)")
else:
    print("· Admin user already exists")

# ─────────────────────────────────────────────────────────────
# 2. DOCTORS  (15 realistic profiles)
# ─────────────────────────────────────────────────────────────
DOCTORS_DATA = [
    {
        "username": "dr.sharma",
        "email": "rajesh.sharma@cityhealthclinic.com",
        "first_name": "Rajesh",
        "last_name": "Sharma",
        "phone": "+1-555-101-0001",
        "specialty": "Cardiology",
        "qualification": "MD, DM Cardiology, FACC",
        "experience_years": 18,
        "bio": "Dr. Sharma is a board-certified cardiologist with over 18 years of experience in interventional cardiology and cardiac imaging. He specializes in coronary artery disease, heart failure management, and preventive cardiology.",
        "consultation_fee": 250.00,
        "available_days": ["mon", "tue", "wed", "thu", "fri"],
        "available_from": datetime.time(8, 0),
        "available_to": datetime.time(16, 0),
    },
    {
        "username": "dr.patel",
        "email": "anita.patel@cityhealthclinic.com",
        "first_name": "Anita",
        "last_name": "Patel",
        "phone": "+1-555-101-0002",
        "specialty": "Neurology",
        "qualification": "MD, DM Neurology, FAAN",
        "experience_years": 15,
        "bio": "Dr. Patel is an experienced neurologist specializing in epilepsy, stroke management, and neurodegenerative disorders. She utilizes the latest diagnostic techniques including EEG and EMG studies.",
        "consultation_fee": 275.00,
        "available_days": ["mon", "tue", "wed", "fri"],
        "available_from": datetime.time(9, 0),
        "available_to": datetime.time(17, 0),
    },
    {
        "username": "dr.johnson",
        "email": "michael.johnson@cityhealthclinic.com",
        "first_name": "Michael",
        "last_name": "Johnson",
        "phone": "+1-555-101-0003",
        "specialty": "Pediatrics",
        "qualification": "MD, FAAP, Board Certified Pediatrician",
        "experience_years": 12,
        "bio": "Dr. Johnson is a compassionate pediatrician dedicated to children's health from newborn to adolescence. He focuses on developmental milestones, immunizations, and childhood illness management.",
        "consultation_fee": 175.00,
        "available_days": ["mon", "tue", "wed", "thu", "fri", "sat"],
        "available_from": datetime.time(8, 30),
        "available_to": datetime.time(15, 30),
    },
    {
        "username": "dr.williams",
        "email": "sarah.williams@cityhealthclinic.com",
        "first_name": "Sarah",
        "last_name": "Williams",
        "phone": "+1-555-101-0004",
        "specialty": "Orthopedic Surgery",
        "qualification": "MD, MS Orthopedics, FAAOS",
        "experience_years": 20,
        "bio": "Dr. Williams is a fellowship-trained orthopedic surgeon specializing in sports medicine, joint replacement, and minimally invasive arthroscopic procedures.",
        "consultation_fee": 300.00,
        "available_days": ["mon", "wed", "thu", "fri"],
        "available_from": datetime.time(10, 0),
        "available_to": datetime.time(18, 0),
    },
    {
        "username": "dr.chen",
        "email": "wei.chen@cityhealthclinic.com",
        "first_name": "Wei",
        "last_name": "Chen",
        "phone": "+1-555-101-0005",
        "specialty": "Dermatology",
        "qualification": "MD, Board Certified Dermatologist",
        "experience_years": 10,
        "bio": "Dr. Chen specializes in medical and cosmetic dermatology, treating conditions like acne, eczema, psoriasis, and skin cancer screening. She performs Mohs surgery and laser treatments.",
        "consultation_fee": 200.00,
        "available_days": ["tue", "wed", "thu", "fri"],
        "available_from": datetime.time(9, 0),
        "available_to": datetime.time(16, 30),
    },
    {
        "username": "dr.garcia",
        "email": "carlos.garcia@cityhealthclinic.com",
        "first_name": "Carlos",
        "last_name": "Garcia",
        "phone": "+1-555-101-0006",
        "specialty": "Internal Medicine",
        "qualification": "MD, ABIM Board Certified",
        "experience_years": 14,
        "bio": "Dr. Garcia provides comprehensive primary care for adults, managing chronic conditions such as diabetes, hypertension, and thyroid disorders. He emphasizes preventive health and wellness.",
        "consultation_fee": 150.00,
        "available_days": ["mon", "tue", "wed", "thu", "fri"],
        "available_from": datetime.time(8, 0),
        "available_to": datetime.time(17, 0),
    },
    {
        "username": "dr.martinez",
        "email": "isabella.martinez@cityhealthclinic.com",
        "first_name": "Isabella",
        "last_name": "Martinez",
        "phone": "+1-555-101-0007",
        "specialty": "Obstetrics & Gynecology",
        "qualification": "MD, FACOG",
        "experience_years": 16,
        "bio": "Dr. Martinez is a skilled OB/GYN providing comprehensive women's health services including prenatal care, high-risk pregnancy management, and minimally invasive gynecological surgery.",
        "consultation_fee": 225.00,
        "available_days": ["mon", "tue", "wed", "thu"],
        "available_from": datetime.time(8, 0),
        "available_to": datetime.time(15, 0),
    },
    {
        "username": "dr.lee",
        "email": "james.lee@cityhealthclinic.com",
        "first_name": "James",
        "last_name": "Lee",
        "phone": "+1-555-101-0008",
        "specialty": "Ophthalmology",
        "qualification": "MD, Fellowship in Retina and Vitreous",
        "experience_years": 11,
        "bio": "Dr. Lee is an ophthalmologist specializing in cataract surgery, glaucoma treatment, and retinal disorders. He uses cutting-edge laser and surgical techniques for vision restoration.",
        "consultation_fee": 225.00,
        "available_days": ["mon", "wed", "fri"],
        "available_from": datetime.time(9, 0),
        "available_to": datetime.time(16, 0),
    },
    {
        "username": "dr.thompson",
        "email": "emily.thompson@cityhealthclinic.com",
        "first_name": "Emily",
        "last_name": "Thompson",
        "phone": "+1-555-101-0009",
        "specialty": "Psychiatry",
        "qualification": "MD, Board Certified Psychiatrist",
        "experience_years": 9,
        "bio": "Dr. Thompson provides compassionate psychiatric care for anxiety, depression, PTSD, and bipolar disorder. She offers medication management and psychotherapy for adolescents and adults.",
        "consultation_fee": 200.00,
        "available_days": ["mon", "tue", "wed", "thu", "fri"],
        "available_from": datetime.time(10, 0),
        "available_to": datetime.time(18, 0),
    },
    {
        "username": "dr.brown",
        "email": "david.brown@cityhealthclinic.com",
        "first_name": "David",
        "last_name": "Brown",
        "phone": "+1-555-101-0010",
        "specialty": "General Surgery",
        "qualification": "MD, FACS, Board Certified Surgeon",
        "experience_years": 22,
        "bio": "Dr. Brown is a seasoned general surgeon with expertise in laparoscopic procedures, hernia repair, gallbladder surgery, and appendectomies. He emphasizes minimally invasive techniques.",
        "consultation_fee": 300.00,
        "available_days": ["mon", "tue", "thu", "fri"],
        "available_from": datetime.time(7, 30),
        "available_to": datetime.time(15, 30),
    },
    {
        "username": "dr.kumar",
        "email": "priya.kumar@cityhealthclinic.com",
        "first_name": "Priya",
        "last_name": "Kumar",
        "phone": "+1-555-101-0011",
        "specialty": "Endocrinology",
        "qualification": "MD, DM Endocrinology",
        "experience_years": 8,
        "bio": "Dr. Kumar is an endocrinologist specializing in diabetes management, thyroid disorders, hormonal imbalances, and metabolic bone disease. She provides personalized treatment plans.",
        "consultation_fee": 225.00,
        "available_days": ["tue", "wed", "thu", "fri"],
        "available_from": datetime.time(9, 0),
        "available_to": datetime.time(17, 0),
    },
    {
        "username": "dr.anderson",
        "email": "robert.anderson@cityhealthclinic.com",
        "first_name": "Robert",
        "last_name": "Anderson",
        "phone": "+1-555-101-0012",
        "specialty": "Pulmonology",
        "qualification": "MD, FCCP, Board Certified Pulmonologist",
        "experience_years": 13,
        "bio": "Dr. Anderson treats respiratory conditions including asthma, COPD, sleep apnea, and lung infections. He performs bronchoscopy and pulmonary function testing.",
        "consultation_fee": 250.00,
        "available_days": ["mon", "tue", "wed", "thu"],
        "available_from": datetime.time(8, 0),
        "available_to": datetime.time(16, 0),
    },
    {
        "username": "dr.nguyen",
        "email": "lisa.nguyen@cityhealthclinic.com",
        "first_name": "Lisa",
        "last_name": "Nguyen",
        "phone": "+1-555-101-0013",
        "specialty": "ENT (Otolaryngology)",
        "qualification": "MD, Board Certified Otolaryngologist",
        "experience_years": 7,
        "bio": "Dr. Nguyen specializes in ear, nose, and throat disorders including sinusitis, hearing loss, tonsillitis, and voice disorders. She performs both medical and surgical treatment.",
        "consultation_fee": 200.00,
        "available_days": ["mon", "wed", "thu", "fri"],
        "available_from": datetime.time(9, 30),
        "available_to": datetime.time(17, 30),
    },
    {
        "username": "dr.wilson",
        "email": "hannah.wilson@cityhealthclinic.com",
        "first_name": "Hannah",
        "last_name": "Wilson",
        "phone": "+1-555-101-0014",
        "specialty": "Rheumatology",
        "qualification": "MD, MACR, Board Certified Rheumatologist",
        "experience_years": 11,
        "bio": "Dr. Wilson diagnoses and treats autoimmune and inflammatory conditions including rheumatoid arthritis, lupus, gout, and fibromyalgia. She adopts a multidisciplinary approach to care.",
        "consultation_fee": 225.00,
        "available_days": ["tue", "wed", "thu", "fri"],
        "available_from": datetime.time(8, 30),
        "available_to": datetime.time(16, 30),
    },
    {
        "username": "dr.taylor",
        "email": "samuel.taylor@cityhealthclinic.com",
        "first_name": "Samuel",
        "last_name": "Taylor",
        "phone": "+1-555-101-0015",
        "specialty": "Urology",
        "qualification": "MD, FACS, Board Certified Urologist",
        "experience_years": 17,
        "bio": "Dr. Taylor specializes in urological conditions including kidney stones, prostate disorders, urinary incontinence, and male infertility. He is skilled in robotic-assisted surgery.",
        "consultation_fee": 275.00,
        "available_days": ["mon", "tue", "wed", "fri"],
        "available_from": datetime.time(8, 0),
        "available_to": datetime.time(16, 0),
    },
]

doctors = []
for doc_data in DOCTORS_DATA:
    user, created = User.objects.get_or_create(
        username=doc_data["username"],
        defaults={
            "email": doc_data["email"],
            "first_name": doc_data["first_name"],
            "last_name": doc_data["last_name"],
            "role": User.Role.DOCTOR,
            "phone": doc_data["phone"],
        }
    )
    if created:
        user.set_password("DocPass123!")
        user.save()

    doc, _ = Doctor.objects.get_or_create(
        user=user,
        defaults={
            "specialty": doc_data["specialty"],
            "qualification": doc_data["qualification"],
            "experience_years": doc_data["experience_years"],
            "bio": doc_data["bio"],
            "consultation_fee": doc_data["consultation_fee"],
            "available_days": doc_data["available_days"],
            "available_from": doc_data["available_from"],
            "available_to": doc_data["available_to"],
        }
    )
    doctors.append(doc)

print(f"✓ {len(doctors)} doctors created/found")
for d in doctors:
    print(f"  · Dr. {d.user.first_name} {d.user.last_name} — {d.specialty}")

# ─────────────────────────────────────────────────────────────
# 3. PATIENTS  (20 realistic profiles)
# ─────────────────────────────────────────────────────────────
PATIENTS_DATA = [
    {
        "username": "john.doe",
        "email": "john.doe@email.com",
        "first_name": "John",
        "last_name": "Doe",
        "phone": "+1-555-201-0001",
        "date_of_birth": datetime.date(1985, 3, 15),
        "gender": "male",
        "blood_group": "O+",
        "address": "142 Oak Street, Apartment 5A, Springfield, IL 62701",
        "allergies": "Penicillin",
        "medical_notes": "History of mild hypertension. On Lisinopril 10mg daily.",
    },
    {
        "username": "jane.smith",
        "email": "jane.smith@email.com",
        "first_name": "Jane",
        "last_name": "Smith",
        "phone": "+1-555-201-0002",
        "date_of_birth": datetime.date(1990, 7, 22),
        "gender": "female",
        "blood_group": "A+",
        "address": "87 Maple Drive, Unit 12, Oakville, CA 94025",
        "allergies": "Sulfa drugs, Latex",
        "medical_notes": "Gestational diabetes during second pregnancy. Currently monitoring glucose levels.",
    },
    {
        "username": "robert.chen",
        "email": "robert.chen@email.com",
        "first_name": "Robert",
        "last_name": "Chen",
        "phone": "+1-555-201-0003",
        "date_of_birth": datetime.date(1978, 11, 8),
        "gender": "male",
        "blood_group": "B+",
        "address": "2201 Pine Avenue, Suite B, Portland, OR 97201",
        "allergies": "None",
        "medical_notes": "Type 2 diabetes managed with Metformin. Annual eye and foot exams up to date.",
    },
    {
        "username": "maria.gonzalez",
        "email": "maria.gonzalez@email.com",
        "first_name": "Maria",
        "last_name": "Gonzalez",
        "phone": "+1-555-201-0004",
        "date_of_birth": datetime.date(1995, 1, 30),
        "gender": "female",
        "blood_group": "AB+",
        "address": "509 Elm Street, Denver, CO 80202",
        "allergies": "Ibuprofen",
        "medical_notes": "Seasonal allergies. Uses Flonase nasal spray as needed.",
    },
    {
        "username": "david.kim",
        "email": "david.kim@email.com",
        "first_name": "David",
        "last_name": "Kim",
        "phone": "+1-555-201-0005",
        "date_of_birth": datetime.date(1982, 6, 12),
        "gender": "male",
        "blood_group": "A-",
        "address": "1750 Willow Lane, Austin, TX 78701",
        "allergies": "Aspirin",
        "medical_notes": "Chronic lower back pain. Physical therapy ongoing. MRI results on file.",
    },
    {
        "username": "susan.patel",
        "email": "susan.patel@email.com",
        "first_name": "Susan",
        "last_name": "Patel",
        "phone": "+1-555-201-0006",
        "date_of_birth": datetime.date(1988, 9, 5),
        "gender": "female",
        "blood_group": "O-",
        "address": "430 Birch Road, Apartment 22, Seattle, WA 98101",
        "allergies": "None",
        "medical_notes": "Hypothyroidism managed with Levothyroxine. TSH levels stable.",
    },
    {
        "username": "james.wilson",
        "email": "james.wilson@email.com",
        "first_name": "James",
        "last_name": "Wilson",
        "phone": "+1-555-201-0007",
        "date_of_birth": datetime.date(1970, 4, 18),
        "gender": "male",
        "blood_group": "B-",
        "address": "890 Cedar Court, Miami, FL 33101",
        "allergies": "Codeine",
        "medical_notes": "History of atrial fibrillation. On Warfarin. INR monitored monthly.",
    },
    {
        "username": "emily.brown",
        "email": "emily.brown@email.com",
        "first_name": "Emily",
        "last_name": "Brown",
        "phone": "+1-555-201-0008",
        "date_of_birth": datetime.date(2000, 12, 3),
        "gender": "female",
        "blood_group": "A+",
        "address": "1122 Aspen Way, Nashville, TN 37201",
        "allergies": "Peanuts, Tree nuts",
        "medical_notes": "Carries EpiPen for anaphylaxis. Mild asthma managed with albuterol inhaler.",
    },
    {
        "username": "michael.garcia",
        "email": "michael.garcia@email.com",
        "first_name": "Michael",
        "last_name": "Garcia",
        "phone": "+1-555-201-0009",
        "date_of_birth": datetime.date(1975, 8, 25),
        "gender": "male",
        "blood_group": "AB-",
        "address": "345 Poplar Street, Chicago, IL 60601",
        "allergies": "Erythromycin",
        "medical_notes": "GERD managed with Omeprazole. Colonoscopy scheduled for next quarter.",
    },
    {
        "username": "sarah.nguyen",
        "email": "sarah.nguyen@email.com",
        "first_name": "Sarah",
        "last_name": "Nguyen",
        "phone": "+1-555-201-0010",
        "date_of_birth": datetime.date(1992, 2, 14),
        "gender": "female",
        "blood_group": "O+",
        "address": "678 Redwood Blvd, San Francisco, CA 94102",
        "allergies": "None",
        "medical_notes": "Anxiety disorder managed with Sertraline. Regular therapy sessions.",
    },
    {
        "username": "william.martinez",
        "email": "william.martinez@email.com",
        "first_name": "William",
        "last_name": "Martinez",
        "phone": "+1-555-201-0011",
        "date_of_birth": datetime.date(1965, 5, 20),
        "gender": "male",
        "blood_group": "B+",
        "address": "2345 Spruce Drive, Phoenix, AZ 85001",
        "allergies": "Morphine",
        "medical_notes": "COPD with moderate airflow limitation. Uses Symbicort inhaler. Former smoker, quit 2018.",
    },
    {
        "username": "amanda.taylor",
        "email": "amanda.taylor@email.com",
        "first_name": "Amanda",
        "last_name": "Taylor",
        "phone": "+1-555-201-0012",
        "date_of_birth": datetime.date(1998, 10, 7),
        "gender": "female",
        "blood_group": "A+",
        "address": "567 Magnolia Lane, Raleigh, NC 27601",
        "allergies": "None",
        "medical_notes": "Polycystic ovary syndrome. On oral contraceptives for cycle regulation.",
    },
    {
        "username": "richard.lee",
        "email": "richard.lee@email.com",
        "first_name": "Richard",
        "last_name": "Lee",
        "phone": "+1-555-201-0013",
        "date_of_birth": datetime.date(1958, 3, 11),
        "gender": "male",
        "blood_group": "O+",
        "address": "1890 Sycamore Street, Boston, MA 02101",
        "allergies": "Contrast dye",
        "medical_notes": "Prostatic hyperplasia. On Tamsulosin. Scheduled for annual PSA screening.",
    },
    {
        "username": "jennifer.thomas",
        "email": "jennifer.thomas@email.com",
        "first_name": "Jennifer",
        "last_name": "Thomas",
        "phone": "+1-555-201-0014",
        "date_of_birth": datetime.date(1987, 7, 29),
        "gender": "female",
        "blood_group": "AB+",
        "address": "4321 Cypress Avenue, Minneapolis, MN 55401",
        "allergies": "Tetracycline",
        "medical_notes": "Rheumatoid arthritis managed with Methotrexate. Regular blood work for liver monitoring.",
    },
    {
        "username": "daniel.jackson",
        "email": "daniel.jackson@email.com",
        "first_name": "Daniel",
        "last_name": "Jackson",
        "phone": "+1-555-201-0015",
        "date_of_birth": datetime.date(1993, 11, 16),
        "gender": "male",
        "blood_group": "A-",
        "address": "789 Walnut Circle, Dallas, TX 75201",
        "allergies": "None",
        "medical_notes": "Sports injury — ACL reconstruction (2022). Post-surgical rehab completed. Monthly progress follow-ups.",
    },
    {
        "username": "lisa.anderson",
        "email": "lisa.anderson@email.com",
        "first_name": "Lisa",
        "last_name": "Anderson",
        "phone": "+1-555-201-0016",
        "date_of_birth": datetime.date(1980, 4, 2),
        "gender": "female",
        "blood_group": "B-",
        "address": "2100 Juniper Way, Atlanta, GA 30301",
        "allergies": "Shellfish",
        "medical_notes": "Migraine disorder. On Topiramate for prevention. Uses Sumatriptan for acute episodes.",
    },
    {
        "username": "kevin.moore",
        "email": "kevin.moore@email.com",
        "first_name": "Kevin",
        "last_name": "Moore",
        "phone": "+1-555-201-0017",
        "date_of_birth": datetime.date(1972, 8, 19),
        "gender": "male",
        "blood_group": "O+",
        "address": "5678 Hemlock Lane, Philadelphia, PA 19101",
        "allergies": "Amoxicillin",
        "medical_notes": "Kidney stones history. Increased hydration protocol. Annual renal ultrasound.",
    },
    {
        "username": "rachel.white",
        "email": "rachel.white@email.com",
        "first_name": "Rachel",
        "last_name": "White",
        "phone": "+1-555-201-0018",
        "date_of_birth": datetime.date(2002, 6, 10),
        "gender": "female",
        "blood_group": "A+",
        "address": "333 Dogwood Drive, Charlotte, NC 28201",
        "allergies": "Bee stings",
        "medical_notes": "Eczema treated with topical corticosteroids. Allergy testing completed.",
    },
    {
        "username": "anthony.hall",
        "email": "anthony.hall@email.com",
        "first_name": "Anthony",
        "last_name": "Hall",
        "phone": "+1-555-201-0019",
        "date_of_birth": datetime.date(1968, 1, 23),
        "gender": "male",
        "blood_group": "B+",
        "address": "4400 Chestnut Road, Detroit, MI 48201",
        "allergies": "NSAIDs",
        "medical_notes": "Type 2 diabetes and hypertension. On Metformin and Amlodipine. HbA1c 6.8%.",
    },
    {
        "username": "natalie.harris",
        "email": "natalie.harris@email.com",
        "first_name": "Natalie",
        "last_name": "Harris",
        "phone": "+1-555-201-0020",
        "date_of_birth": datetime.date(1996, 9, 28),
        "gender": "female",
        "blood_group": "O-",
        "address": "1200 Laurel Place, San Diego, CA 92101",
        "allergies": "None",
        "medical_notes": "Iron-deficiency anemia. On ferrous sulfate supplementation. Follow-up CBC in 3 months.",
    },
]

patients = []
for pat_data in PATIENTS_DATA:
    user, created = User.objects.get_or_create(
        username=pat_data["username"],
        defaults={
            "email": pat_data["email"],
            "first_name": pat_data["first_name"],
            "last_name": pat_data["last_name"],
            "role": User.Role.PATIENT,
            "phone": pat_data["phone"],
        }
    )
    if created:
        user.set_password("PatPass123!")
        user.save()

    pat, _ = Patient.objects.get_or_create(
        user=user,
        defaults={
            "date_of_birth": pat_data["date_of_birth"],
            "gender": pat_data["gender"],
            "blood_group": pat_data["blood_group"],
            "address": pat_data["address"],
            "allergies": pat_data["allergies"],
            "medical_notes": pat_data["medical_notes"],
        }
    )
    patients.append(pat)

print(f"✓ {len(patients)} patients created/found")
for p in patients:
    print(f"  · {p.user.first_name} {p.user.last_name} — DOB: {p.date_of_birth}")

# ─────────────────────────────────────────────────────────────
# 4. APPOINTMENTS  (30 realistic appointments)
# ─────────────────────────────────────────────────────────────
APPOINTMENT_REASONS = [
    "Annual physical examination",
    "Follow-up for blood pressure monitoring",
    "Persistent headaches and dizziness",
    "Routine diabetes management check-up",
    "Knee pain after exercise",
    "Skin rash — possible allergic reaction",
    "Chest tightness and shortness of breath",
    "Well-child visit and immunizations",
    "Post-surgical follow-up",
    "Lower back pain radiating to legs",
    "Anxiety and sleep disturbance",
    "Sore throat and persistent cough",
    "Prenatal checkup — second trimester",
    "Eye exam — blurred vision complaint",
    "Joint stiffness and morning pain",
    "Urinary tract symptoms",
    "Thyroid function review",
    "Chronic fatigue evaluation",
    "Asthma management and inhaler review",
    "Hearing loss in left ear",
]

today = timezone.now().date()
appointment_count = 0

# Past appointments (completed / cancelled)
for i in range(12):
    doc = doctors[i % len(doctors)]
    pat = patients[i % len(patients)]
    appt_date = today - datetime.timedelta(days=random.randint(3, 30))
    appt_time = datetime.time(random.choice([9, 10, 11, 13, 14, 15, 16]), 0)
    status = random.choice([Appointment.Status.COMPLETED, Appointment.Status.CANCELLED])
    reason = APPOINTMENT_REASONS[i % len(APPOINTMENT_REASONS)]
    notes = "Patient assessed. Vitals normal. Continue current medications." if status == "completed" else ""

    if not Appointment.objects.filter(doctor=doc, date=appt_date, time=appt_time).exists():
        Appointment.objects.create(
            patient=pat,
            doctor=doc,
            date=appt_date,
            time=appt_time,
            status=status,
            reason=reason,
            notes=notes,
            created_by=admin_user,
        )
        appointment_count += 1

# Upcoming appointments (pending / confirmed)
for i in range(18):
    doc = doctors[(i + 3) % len(doctors)]
    pat = patients[(i + 5) % len(patients)]
    appt_date = today + datetime.timedelta(days=random.randint(1, 21))
    appt_time = datetime.time(random.choice([8, 9, 10, 11, 13, 14, 15, 16, 17]), 0)
    status = random.choice([Appointment.Status.PENDING, Appointment.Status.CONFIRMED])
    reason = APPOINTMENT_REASONS[(i + 5) % len(APPOINTMENT_REASONS)]

    if not Appointment.objects.filter(doctor=doc, date=appt_date, time=appt_time).exists():
        Appointment.objects.create(
            patient=pat,
            doctor=doc,
            date=appt_date,
            time=appt_time,
            status=status,
            reason=reason,
            created_by=admin_user,
        )
        appointment_count += 1

print(f"✓ {appointment_count} appointments created")

# ─────────────────────────────────────────────────────────────
# SUMMARY
# ─────────────────────────────────────────────────────────────
print()
print("=" * 60)
print("  Seed Summary")
print("=" * 60)
print(f"  Admin:         1 user    (admin / Admin123!)")
print(f"  Doctors:       {Doctor.objects.count()} profiles (password: DocPass123!)")
print(f"  Patients:      {Patient.objects.count()} profiles (password: PatPass123!)")
print(f"  Appointments:  {Appointment.objects.count()} total")
print("=" * 60)
print("  Done! ✓")
print("=" * 60)
