from django.db import migrations, models


TITLE_CATEGORIES = {
    "Tomorrow's Corrections": "political",
    "Pokemon Go Fridge": "absurd",
    "Empty Promises": "political",
    "Brexit Luggage": "political",
    "Pickup Denied": "everyday",
    "Fitness Tracker": "everyday",
    "FIFA Fees": "business",
    "FIFA Cash Register": "business",
    "Greek Garage Sale": "political",
    "Emissions Test": "political",
    "Goldfish Surveillance": "absurd",
    "Shutdown Exception": "political",
    "Mars Parking Ticket": "absurd",
    "Fiscal Cliff": "political",
    "Promise Breaker": "political",
    "Couch Potato Gold": "everyday",
    "Facebook IPO": "business",
    "Doomsday Refund": "absurd",
    "Friend Request": "everyday",
    "Cake Interviews": "workplace",
    "North Pole 2": "absurd",
    "North Pole": "absurd",
    "Model T": "business",
    "Tea Party": "political",
    "Market Panic": "business",
    "Chess Match": "political",
    "Food Regulation": "political",
    "Sky Congestion": "everyday",
    "Its Called Diplomacy": "political",
    "Standard Oil": "business",
    "Therapy Clinic": "everyday",
    "Rock n Roll": "everyday",
    "Chicken or Egg": "absurd",
}

CATEGORY_CHOICES = [
    ("workplace", "Workplace Humor"),
    ("political", "Political Satire"),
    ("absurd", "Absurd Humor"),
    ("school", "School Humor"),
    ("business", "Business Humor"),
    ("everyday", "Everyday Life"),
    ("other", "Other"),
]


def assign_categories(apps, schema_editor):
    GalleryImage = apps.get_model("gallery", "GalleryImage")
    for title, category in TITLE_CATEGORIES.items():
        GalleryImage.objects.filter(title=title).update(category=category)


class Migration(migrations.Migration):
    dependencies = [
        ("gallery", "0007_galleryimage_show_in_hero"),
    ]

    operations = [
        migrations.AddField(
            model_name="galleryimage",
            name="category",
            field=models.CharField(
                choices=CATEGORY_CHOICES,
                default="other",
                max_length=20,
                help_text="Required primary category used by the storefront.",
            ),
        ),
        migrations.RunPython(assign_categories, migrations.RunPython.noop),
        migrations.AlterField(
            model_name="galleryimage",
            name="category",
            field=models.CharField(
                choices=CATEGORY_CHOICES,
                max_length=20,
                help_text="Required primary category used by the storefront.",
            ),
        ),
    ]
