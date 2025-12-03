import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

export default function DoctorNotesFullUI() {
  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary-600 via-soft-500 to-primary-700 bg-clip-text text-transparent mb-4">
            Doctor Notes
          </h1>
          <p className="text-lg sm:text-xl text-soft-600 font-medium">
            Complete Intake Form
          </p>
        </div>

        {/* ------------------------------------------------------- */}
        {/* SECTION 1 — PERSONAL INFO */}
        {/* ------------------------------------------------------- */}
        <Section title="SECTION 1 — PERSONAL INFO" delay={0} defaultOpen={true}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <TextArea label="Personal History" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Reason for Joining Program" />
            </div>
            <Input label="Ethnicity" />
            <DateInput label="Joining Date" />
            <DateInput label="Expiry Date" />
            <DateInput label="Diet Prescription Date" />
            <div className="md:col-span-2">
              <TextArea label="Duration of Diet" />
            </div>
            <div className="md:col-span-2">
              <Radio label="Previous Diet Taken" options={["Yes", "No"]} />
            </div>
            <div className="md:col-span-2">
              <TextArea label="If Yes, Mention Details" />
            </div>
            <Select
              label="Type of Diet Taken"
              options={["By Google", "By Experts"]}
            />
            <Select label="Marital Status" options={["Married", "Unmarried"]} />
            <Input label="Number of Children" type="number" />
            <Select
              label="Diet Preference"
              options={["Veg", "Non-Veg", "Egg & Veg"]}
            />
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
              <TextArea label="Wakeup Time" />
              <TextArea label="Bed Time" />
              <TextArea label="Day Nap" />
            </div>
            <Select
              label="Workout Timing"
              options={["Morning", "Afternoon", "Evening", "Night"]}
            />
            <Select
              label="Workout Type"
              options={["Sport Type", "Yoga", "Gym", "Homebase"]}
            />
          </div>
        </Section>

        {/* ------------------------------------------------------- */}
        {/* SECTION 2 — 24-HOUR FOOD RECALL */}
        {/* ------------------------------------------------------- */}
        <Section
          title="SECTION 2 — 24-HOUR FOOD RECALL"
          delay={100}
          defaultOpen={true}
        >
          {/* ---------------- MORNING ---------------- */}
          <SubSection title="Morning Intake">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextArea label="Time" />
              <Input label="Water Intake (Number)" type="number" />
              <div className="md:col-span-2">
                <TextArea label="Any Medicines" />
              </div>
              <CheckboxWithText label="Tea" subLabel="Tea Type" />
              <Checkbox label="Coffee" />
              <Checkbox label="Lemon Water" />
              <CheckboxWithText label="Garlic & Other Herbs" subLabel="Types" />
              <CheckboxWithText label="Soaked Dry Fruits" subLabel="Quantity" />
              <CheckboxWithText label="Biscuit / Toast" subLabel="Quantity" />
              <TextArea label="Fruits" />
              <TextArea label="Fruit Quantity" />
            </div>
          </SubSection>

          {/* ---------------- BREAKFAST ---------------- */}
          <SubSection title="Breakfast">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TextArea label="Time" />
              <FoodQty label="Poha" />
              <FoodQty label="Upma" />
              <FoodQty label="Paratha" />
              <FoodQty label="Stuffed Paratha" />
              <FoodQty label="Puri" />
              <div className="md:col-span-2 lg:col-span-1">
                <Checkbox label="Roti" />
              </div>
              <div className="md:col-span-2">
                <Radio
                  label="Roti Ghee"
                  options={["With Ghee", "Without Ghee"]}
                />
              </div>
              <FoodQty label="Idly/Dosa" />
              <FoodQty label="Bread Butter" />
              <FoodQty label="Sandwich" />
              <FoodQty label="Egg" />
              <FoodQty label="Juice" />
              <FoodQty label="Fruits" />
              <FoodQty label="Milk" />
              <div className="md:col-span-2 lg:col-span-3">
                <TextArea label="Other" />
              </div>
            </div>
          </SubSection>

          {/* ---------------- MID MORNING ---------------- */}
          <SubSection title="Mid Morning">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TextArea label="Time" />
              <FoodQty label="Buttermilk" />
              <FoodQty label="Curd" />
              <FoodQty label="Fruit" />
              <FoodQty label="Tea / Coffee" />
              <FoodQty label="Other" />
            </div>
          </SubSection>

          {/* ---------------- LUNCH ---------------- */}
          <SubSection title="Lunch">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextArea label="Time" />
              <div className="md:col-span-1"></div>
              <Qty5Select label="Rice (Bowls)" />
              <Select
                label="Rice Type"
                options={["White", "Brown", "Usna/Steam", "Starch Free"]}
              />
              <Qty5Select label="Roti (Count)" />
              <div className="md:col-span-2"></div>
              <Qty5Select label="Dal (Bowls)" />
              <Select
                label="Dal Type"
                options={["Yellow", "Black", "Moong", "Masoor", "Moth", "Mix"]}
              />
              <div className="md:col-span-2">
                <TextArea label="Other Dal Type" />
              </div>
              <Qty5Select label="Sambhar (Bowls)" />
              <Select
                label="Sambhar Type"
                options={["Yellow", "Black", "Moong", "Masoor", "Moth", "Mix"]}
              />
              <div className="md:col-span-2">
                <TextArea label="Other Sambhar Type" />
              </div>
              <Qty5Select label="Curd/Kadhi (Bowls)" />
              <Qty5Select label="Chole/Rajma/Beans (Bowls)" />
              <FoodQty label="Chicken" />
              <FoodQty label="Fish" />
              <FoodQty label="Mutton" />
              <FoodQty label="Seafood" />
              <Qty5Select label="Pulao" checkbox />
              <Qty5Select label="Khichdi" checkbox />
              <Qty5Select label="Biryani" checkbox />
              <div className="md:col-span-2">
                <Checkbox label="Salad" />
              </div>
              <TextArea label="Salad Type" />
              <TextArea label="Salad Quantity" />
              <CheckboxWithText label="Chutney" subLabel="Type" />
              <Checkbox label="Pickle" />
              <div className="md:col-span-2">
                <TextArea label="Other" />
              </div>
              <div className="md:col-span-2">
                <TextArea label="Other Quantity" />
              </div>
            </div>
          </SubSection>

          {/* ---------------- MID DAY ---------------- */}
          <SubSection title="Mid Day">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <TextArea label="Time" />
              <Qty5Select label="Sweets" checkbox />
              <Qty5Select label="Dessert" checkbox />
              <Qty5Select label="Laddu" checkbox />
              <Qty5Select label="Fruits" checkbox />
              <div className="md:col-span-2">
                <TextArea label="Other" />
              </div>
              <div className="md:col-span-2">
                <TextArea label="Other Quantity" />
              </div>
            </div>
          </SubSection>

          {/* ---------------- EVENING SNACK ---------------- */}
          <SubSection title="Evening Snack">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TextArea label="Time" />
              <FoodQty label="Biscuit / Toast" />
              <FoodQty label="Namkeen" />
              <Qty5Select label="Poha" checkbox />
              <Qty5Select label="Upma" checkbox />
              <Qty5Select label="Sandwich" checkbox />
              <Qty5Select label="Dosa" checkbox />
              <FoodQty label="Chana" />
              <FoodQty label="Makhana" />
              <FoodQty label="Groundnuts" />
              <div className="md:col-span-2 lg:col-span-1">
                <Checkbox label="Tea / Coffee" />
              </div>
              <div className="md:col-span-2 lg:col-span-1">
                <Checkbox label="Milk" />
              </div>
              <div className="md:col-span-2 lg:col-span-3">
                <TextArea label="Other" />
              </div>
              <div className="md:col-span-2 lg:col-span-3">
                <TextArea label="Other Quantity" />
              </div>
            </div>
          </SubSection>

          {/* ---------------- DINNER ---------------- */}
          <SubSection title="Dinner (Same as Lunch + Mid-Day)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextArea label="Time" />
              <div className="md:col-span-1"></div>
              <Qty5Select label="Rice (Bowls)" />
              <Select
                label="Rice Type"
                options={["White", "Brown", "Usna/Steam", "Starch Free"]}
              />
              <Qty5Select label="Roti (Count)" />
              <div className="md:col-span-2"></div>
              <Qty5Select label="Dal (Bowls)" />
              <Select
                label="Dal Type"
                options={["Yellow", "Black", "Moong", "Masoor", "Moth", "Mix"]}
              />
              <div className="md:col-span-2">
                <TextArea label="Other Dal Type" />
              </div>
              <Qty5Select label="Sambhar (Bowls)" />
              <Select
                label="Sambhar Type"
                options={["Yellow", "Black", "Moong", "Masoor", "Moth", "Mix"]}
              />
              <div className="md:col-span-2">
                <TextArea label="Other Sambhar Type" />
              </div>
              <Qty5Select label="Curd/Kadhi (Bowls)" />
              <Qty5Select label="Chole/Rajma/Beans (Bowls)" />
              <FoodQty label="Chicken" />
              <FoodQty label="Fish" />
              <FoodQty label="Mutton" />
              <FoodQty label="Seafood" />
              <Qty5Select label="Pulao" checkbox />
              <Qty5Select label="Khichdi" checkbox />
              <Qty5Select label="Biryani" checkbox />
              <div className="md:col-span-2">
                <Checkbox label="Salad" />
              </div>
              <TextArea label="Salad Type" />
              <TextArea label="Salad Quantity" />
              <CheckboxWithText label="Chutney" subLabel="Type" />
              <Checkbox label="Pickle" />
              <div className="md:col-span-2">
                <TextArea label="Other" />
              </div>
              <div className="md:col-span-2">
                <TextArea label="Other Quantity" />
              </div>
              <div className="md:col-span-2">
                <Qty5Select label="Sweets" checkbox />
              </div>
              <div className="md:col-span-2">
                <Qty5Select label="Dessert" checkbox />
              </div>
              <div className="md:col-span-2">
                <Qty5Select label="Laddu" checkbox />
              </div>
              <div className="md:col-span-2">
                <Qty5Select label="Fruits" checkbox />
              </div>
              <div className="md:col-span-2">
                <TextArea label="Other" />
              </div>
              <div className="md:col-span-2">
                <TextArea label="Other Quantity" />
              </div>
            </div>
          </SubSection>
        </Section>

        {/* ------------------------------------------------------- */}
        {/* SECTION 3 — WEEKEND DIET */}
        {/* ------------------------------------------------------- */}
        <Section
          title="SECTION 3 — Weekend Diet"
          delay={200}
          defaultOpen={true}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextArea label="Snacks" />
            <TextArea label="Starters" />
            <div className="md:col-span-2">
              <TextArea label="Main Course" />
            </div>
            <div className="md:col-span-2">
              <Select
                label="Changes in Diet"
                options={[
                  "Same",
                  "Skip things in weekend",
                  "Difference in timing/food pattern/schedule",
                ]}
              />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Eating Out — Food Items" />
            </div>
            <Select
              label="Eating Out — Frequency"
              options={[
                "Daily",
                "Times in week",
                "Times in month",
                "Times in 6 months",
              ]}
            />
            <div className="md:col-span-2">
              <TextArea label="Ordered From Outside — Food Items" />
            </div>
            <FoodQty label="Snacks List" />
            <FoodQty label="Starter List" />
            <FoodQty label="Main Course List" />
            <FoodQty label="Sweet Item List" />
            <TextArea label="Sleeping Time (Weekend)" />
            <TextArea label="Wakeup Time (Weekend)" />
            <TextArea label="Nap Time (Weekend)" />
          </div>
        </Section>

        {/* ------------------------------------------------------- */}
        {/* SECTION 4 — QUESTIONNAIRE */}
        {/* ------------------------------------------------------- */}
        <Section
          title="SECTION 4 — Questionnaire For Recall"
          delay={300}
          defaultOpen={true}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Radio label="Food Allergies" options={["Yes", "No"]} />
            <Radio label="Food Intolerance" options={["Yes", "No"]} />
            <div className="md:col-span-2">
              <Select
                label="Intolerance Type"
                options={[
                  "Soya",
                  "Gluten",
                  "Lactose",
                  "Citrus Fruits",
                  "Egg",
                  "Milk",
                  "Curd",
                  "Other",
                ]}
              />
            </div>
            <Select
              label="Eating Speed"
              options={["Quick", "Slow", "Moderate"]}
            />
            <Select
              label="Activity During Meal"
              options={[
                "Work on PC",
                "Phone",
                "TV",
                "Discussions",
                "N/A",
                "Other",
              ]}
            />
            <Radio label="Hunger Pangs" options={["Yes", "No"]} />
            <Select
              label="Hunger Pangs Time"
              options={["Morning", "Afternoon", "Evening", "Night"]}
            />
            <div className="md:col-span-2">
              <Radio
                label="Emotional Eater / Mood-based Eating"
                options={["Yes", "No"]}
              />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Describe Emotional Eating" />
            </div>
            <Select
              label="Main Meal"
              options={["Breakfast", "Lunch", "Dinner"]}
            />
            <div className="md:col-span-2">
              <TextArea label="Snack Foods You Prefer" />
            </div>
            <Radio label="Crave Sweets?" options={["Yes", "No"]} />
            <div className="md:col-span-2">
              <TextArea label="Sweet Types (Chocolates/Indian Sweets)" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Specific Likes" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Specific Dislikes" />
            </div>
            <Radio label="Fasting in Week?" options={["Yes", "No"]} />
            <Select
              label="Fasting Reason"
              options={["Religious Based", "Personal Based"]}
            />
          </div>
        </Section>

        {/* ------------------------------------------------------- */}
        {/* SECTION 5 — FOOD FREQUENCY */}
        {/* ------------------------------------------------------- */}
        <Section
          title="SECTION 5 — Food Frequency"
          delay={400}
          defaultOpen={true}
        >
          <SubSection title="Non-Veg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FoodPrep label="Fish" prepOptions={["Dry Form", "Curry Form"]} />
              <FoodPrep
                label="White Meat"
                prepOptions={["Dry Form", "Curry Form"]}
              />
              <FoodPrep
                label="Mutton"
                prepOptions={["Dry Form", "Curry Form"]}
              />
              <FoodPrep
                label="Sea Fish"
                prepOptions={["Dry Form", "Curry Form"]}
              />
              <div className="md:col-span-2">
                <FoodPrep
                  label="Egg"
                  prepOptions={["Boiled", "Burnt", "Omelette", "Poach"]}
                />
              </div>
            </div>
          </SubSection>

          <SubSection title="Dairy">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Qty5Select label="Milk (Glass)" checkbox />
              <Radio
                label="Curd / Buttermilk"
                options={["Daily", "Weekly", "Monthly"]}
              />
            </div>
          </SubSection>

          <SubSection title="Packaged / Daily Items">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Noodles",
                "Butter/Cream/Ghee",
                "Ghee Chapati",
                "Cheese",
                "Ice Cream",
                "Milkshake",
                "Chocolate",
                "Fried Foods",
                "Pickle/Papad",
                "Lemon Sweets",
                "Biscuits",
                "Sweets/Desserts",
                "Jam/Sauces",
                "Instant Foods",
                "Soft Drinks",
              ].map((i) => (
                <FrequencyWithQty key={i} label={i} />
              ))}
              <FrequencyWithQty label="Bread" extra={["Once a week"]} />
              <FrequencyWithQty label="Paneer" extra={["Once in 10 days"]} />
            </div>
          </SubSection>

          <SubSection title="Sweeteners">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SweetQty label="Sugar" />
              <SweetQty label="Honey" />
              <SweetQty label="Jaggery" />
            </div>
          </SubSection>

          <SubSection title="Drinks">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DrinkQty label="Tea" />
              <DrinkQty label="Coffee" />
            </div>
          </SubSection>

          <SubSection title="Lifestyle">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <DrinkQty label="Smoking" />
              <DrinkQty label="Tobacco" />
              <AlcoholQty label="Alcohol" />
            </div>
          </SubSection>

          <SubSection title="Water">
            <DrinkQty label="Water" />
          </SubSection>

          <SubSection title="Healthy Foods">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DrinkQty label="Leafy Veg (Bowls)" />
              <DrinkQty label="Fresh Fruits" />
              <DrinkQty label="Dry Fruits & Nuts" />
              <DrinkQty label="Veg Salad" />
            </div>
          </SubSection>

          <SubSection title="Eating Out">
            <Frequency label="Eating Out" />
          </SubSection>

          <SubSection title="Coconut">
            <Frequency label="Coconut (Dry / Fresh)" />
          </SubSection>

          <SubSection title="Pizza/Burger">
            <DrinkQty label="Pizza/Burger" />
          </SubSection>

          <SubSection title="Oil / Fat">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Type of Oil"
                options={[
                  "Sunflower",
                  "Soyabean",
                  "Vegetable Oil",
                  "Rice Bran",
                ]}
              />
              <Select
                label="Oil Per Month"
                options={["1L", "2L", "3L", "4L", "5L"]}
              />
              <div className="md:col-span-2">
                <TextArea label="Total Members in House" />
              </div>
              <div className="md:col-span-2">
                <Radio
                  label="Reuse Fried Oil in Cooking?"
                  options={["Yes", "No"]}
                />
              </div>
            </div>
          </SubSection>
        </Section>

        {/* ------------------------------------------------------- */}
        {/* SECTION 6 — HEALTH PROFILE */}
        {/* ------------------------------------------------------- */}
        <Section
          title="SECTION 6 — Health Profile"
          delay={500}
          defaultOpen={true}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Physical Activity Level"
              options={["Sedentary", "Moderate", "Heavy"]}
            />
            <Select
              label="Sleep Quality"
              options={["Normal", "Inadequate", "Disturbed", "Insomnia"]}
            />
            <div className="md:col-span-2">
              <TextArea label="Insomnia/Pills Details" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Disturbance Due to Urine Break" />
            </div>
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "High B.P",
                "Diabetes",
                "High Cholesterol",
                "Obesity",
                "Cardiac Risk",
                "Heart Problem",
                "Back Pain",
                "Neck Pain",
                "Knee Pain",
                "Shoulder Pain",
                "Respiratory Problem (Asthma/Breathlessness)",
                "Post-Operative",
                "Hormonal Problem",
                "Thyroid",
                "PCOD",
                "PCOS",
                "Gynec Problem",
                "Gastric Problem",
                "Acidity",
                "Constipation",
                "Allergy",
                "Water Retention",
              ].map((i) => (
                <Radio key={i} label={i} options={["Yes", "No"]} />
              ))}
            </div>
            <div className="md:col-span-2">
              <TextArea label="Medication Name" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Medication Reason" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Medication Timing & Quantity" />
            </div>
            <Radio label="Pregnancy" options={["Yes", "No"]} />
            <Radio label="Planning Pregnancy" options={["Yes", "No"]} />
            <div className="md:col-span-2">
              <TextArea label="If Yes, Planning When?" />
            </div>
            <SubSection title="Family History">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <TextArea label="Father" />
                <TextArea label="Mother" />
                <TextArea label="Sibling(s)" />
              </div>
            </SubSection>
          </div>
        </Section>

        {/* ------------------------------------------------------- */}
        {/* SECTION 7 — DIET PRESCRIBED */}
        {/* ------------------------------------------------------- */}
        <Section
          title="SECTION 7 — Diet Prescribed"
          delay={600}
          defaultOpen={true}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DateInput label="Joining Date" />
            <DateInput label="Expiry Date" />
            <DateInput label="Diet Prescription Date" />
            <DateInput label="Date" />
            <div className="md:col-span-2">
              <TextArea label="Duration of Diet" />
            </div>
            <div className="md:col-span-2">
              <TextArea label="Diet Chart" />
            </div>
            <div className="md:col-span-2">
              <FileUpload label="Upload Diet Chart (PDF)" accept=".pdf" />
            </div>
            <Input label="Code" />
          </div>
        </Section>

        {/* Submit Button */}
        <div className="flex justify-center pt-8 pb-12">
          <motion.button
            className="btn-primary px-12 py-4 bg-gradient-to-r from-primary-500 via-primary-600 to-soft-500 hover:from-primary-600 hover:via-primary-700 hover:to-soft-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10">SUBMIT FORM</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ */
/* ---------------- REUSABLE COMPONENTS ----------------- */
/* ------------------------------------------------------ */

function Section({ title, children, delay = 0, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <motion.div
      className="card-hover bg-white/90 backdrop-blur-sm border-2 border-soft-300 rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden"
      whileHover={{ y: -4 }}
    >
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 sm:p-8 lg:p-10 focus:outline-none focus:ring-2 focus:ring-primary-400 rounded-t-2xl hover:bg-gradient-to-r hover:from-primary-50 hover:to-soft-50"
        whileHover={{ backgroundColor: "rgba(255, 241, 242, 0.5)" }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary-600 to-soft-600 bg-clip-text text-transparent">
            {title}
          </h2>
          <div className="flex items-center gap-3">
            <motion.span
              className="text-sm font-semibold text-primary-600 hidden sm:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? "Close" : "Open"}
            </motion.span>
            <motion.svg
              className="w-6 h-6 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </motion.svg>
          </div>
        </div>
      </motion.button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.div
              className="px-6 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-10 space-y-6"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SubSection({ title, children }) {
  return (
    <motion.div
      className="bg-gradient-to-br from-soft-50 via-primary-50 to-soft-100 border-2 border-soft-300 rounded-xl p-5 sm:p-6 space-y-5 shadow-md hover:shadow-lg"
      whileHover={{ y: -2, scale: 1.01 }}
    >
      <h3 className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-primary-600 to-soft-600 bg-clip-text text-transparent flex items-center gap-2">
        <motion.span
          className="w-2 h-2 bg-gradient-to-r from-primary-500 to-soft-500 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        ></motion.span>
        {title}
      </h3>
      <div className="space-y-5">{children}</div>
    </motion.div>
  );
}

function Input({ label, type = "text" }) {
  return (
    <div className="input-group">
      <label className="block font-semibold mb-2 text-soft-700 text-sm sm:text-base">
        {label}
      </label>
      <motion.input
        type={type}
        className="form-input w-full border-2 border-soft-200 bg-white/90 p-3 rounded-lg text-soft-900 focus:border-primary-400 focus:bg-white transition-all duration-300"
        whileFocus={{ scale: 1.02, borderColor: "var(--color-primary-400)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </div>
  );
}

function DateInput({ label }) {
  return <Input label={label} type="date" />;
}

function FileUpload({ label, accept = ".pdf" }) {
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "application/pdf") {
      setFileName(file.name);
      // You can handle the file here, e.g., store it in state or upload it
    }
  };

  return (
    <div className="input-group">
      <label className="block font-semibold mb-2 text-soft-700 text-sm sm:text-base">
        {label}
      </label>
      <motion.div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
          isDragging
            ? "border-primary-400 bg-primary-50"
            : "border-soft-300 bg-white/90 hover:border-primary-300 hover:bg-primary-50/50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center gap-3"
        >
          <motion.svg
            className="w-12 h-12 text-primary-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </motion.svg>
          <div className="text-soft-700">
            <span className="font-semibold text-primary-600 hover:text-primary-700">
              Click to upload
            </span>{" "}
            or drag and drop
          </div>
          <p className="text-sm text-soft-500">PDF files only</p>
          {fileName && (
            <motion.div
              className="mt-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {fileName}
            </motion.div>
          )}
        </label>
      </motion.div>
    </div>
  );
}

function TextArea({ label, small = false }) {
  return (
    <div className="input-group">
      <label className="block font-semibold mb-2 text-soft-700 text-sm sm:text-base">
        {label}
      </label>
      <motion.textarea
        className={`form-input w-full border-2 border-soft-200 bg-white/90 p-3 rounded-lg text-soft-900 focus:border-primary-400 focus:bg-white transition-all duration-300 resize-y ${
          small ? "min-h-[60px] text-sm" : "min-h-[100px]"
        }`}
        whileFocus={{ scale: 1.01, borderColor: "var(--color-primary-400)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </div>
  );
}

function Radio({ label, options }) {
  return (
    <div className="input-group">
      <label className="block font-semibold mb-3 text-soft-700 text-sm sm:text-base">
        {label}
      </label>
      <div className="flex flex-wrap gap-4 sm:gap-6">
        {options.map((o) => (
          <label
            key={o}
            className="flex items-center gap-2 cursor-pointer group px-4 py-2 rounded-lg hover:bg-soft-100 transition-all duration-200"
          >
            <input
              type="radio"
              name={label.replace(/\s+/g, "-")}
              className="w-5 h-5 text-primary-500 focus:ring-2 focus:ring-primary-300 transition-all duration-200"
            />
            <span className="text-soft-700 group-hover:text-soft-900 font-medium transition-colors duration-200">
              {o}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function Checkbox({ label }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group px-3 py-2 rounded-lg hover:bg-soft-100 transition-all duration-200">
      <input
        type="checkbox"
        className="w-5 h-5 text-primary-500 focus:ring-2 focus:ring-primary-300 transition-all duration-200"
      />
      <span className="text-soft-700 group-hover:text-soft-900 font-medium transition-colors duration-200">
        {label}
      </span>
    </label>
  );
}

function CheckboxWithText({ label, subLabel }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <TextArea label={subLabel} />
    </div>
  );
}

function Select({ label, options }) {
  const [selectedValue, setSelectedValue] = useState("");
  const hasOther = options.includes("Other");

  return (
    <div className="input-group">
      <label className="block font-semibold mb-2 text-soft-700 text-sm sm:text-base">
        {label}
      </label>
      <select
        className="form-input w-full border-2 border-soft-200 bg-white/90 p-3 rounded-lg text-soft-900 focus:border-primary-400 focus:bg-white transition-all duration-300 cursor-pointer"
        value={selectedValue}
        onChange={(e) => setSelectedValue(e.target.value)}
      >
        <option value="">Select an option</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <AnimatePresence>
        {hasOther && selectedValue === "Other" && (
          <motion.div
            key="other-textarea"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3"
          >
            <TextArea
              label={`Please specify ${label.toLowerCase()}`}
              small={true}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FoodQty({ label }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <TextArea label={`${label} Quantity`} />
    </div>
  );
}

function Qty5Select({ label, checkbox }) {
  return (
    <div className="space-y-3">
      {checkbox && <Checkbox label={label} />}
      <Select
        label={checkbox ? label : label}
        options={["1", "2", "3", "4", "5"]}
      />
    </div>
  );
}

function FoodPrep({ label, prepOptions }) {
  return (
    <div className="space-y-4 p-4 bg-white/50 rounded-lg border border-soft-200">
      <Checkbox label={label} />
      <Qty5Select label={`${label} Qty (Pieces)`} />
      <Select label="Type of Preparation" options={prepOptions} />
      <TextArea label="Starters" />
      <Frequency label="Frequency" />
    </div>
  );
}

function Frequency({ label, extra = [] }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <Select
        label="Frequency"
        options={["Daily", "Weekly", "Monthly", ...extra]}
      />
    </div>
  );
}

function FrequencyWithQty({ label, extra = [] }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <TextArea label="Quantity" small={true} />
      <Select
        label="Frequency"
        options={["Daily", "Weekly", "Monthly", ...extra]}
      />
    </div>
  );
}

function SweetQty({ label }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <Select
        label="Qty (TSP/TBSP)"
        options={["1", "2", "3", "4", "5", "6", "8", "9", "10"]}
      />
      <Frequency label="Frequency" />
    </div>
  );
}

function DrinkQty({ label }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <Select
        label="Qty (cups/pieces)"
        options={["1", "2", "3", "4", "5", "6", "8", "9", "10"]}
      />
      <Frequency label="Frequency" />
    </div>
  );
}

function AlcoholQty({ label }) {
  return (
    <div className="space-y-3">
      <Checkbox label={label} />
      <TextArea label="Quantity (ml)" />
      <Frequency label="Frequency" />
    </div>
  );
}
