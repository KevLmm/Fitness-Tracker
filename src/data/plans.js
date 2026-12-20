export const plans = {
    'weight-loss' : {
        title: 'Weight Loss Plan',
        description: 'A mix of steady cardio and full-body strength to build a calorie burn you can sustain.',
        days: [
            { day: 'Monday', focus: 'Cardio', details: 'Brisk walk or light jog, 30-40 minutes'},
            { day: 'Tuesday', focus: 'Strength', details: 'Full-body circuit (squats, push-ups, rows, planks), 3 rounds' },
            { day: 'Wednesday', focus: 'Rest', details: 'Rest day or an easy 20-minute walk'},
            { day: 'Thursday', focus: 'Cardio', details: 'Cycling, swimming, or elliptical at a steady pace'},
            { day: 'Friday', focus: 'Strength', details: 'Full-body circuit, 3 rounds'},
            { day: 'Saturday', focus: 'Active recovery', details: 'Long walk or hike, 45-60 minutes'},
            { day: 'Sunday', focus: 'Rest', details: 'Rest and stretch'},
            
        ],
    },

    'strength-muscle-gain': {
        title: 'Strength and Muscle Gain Plan', 
        description: 'A push, legs, pull split with progressive overload: add weight or reps a little each week.',
        days: [
            { day: 'Monday', focus: 'Push', details: 'Bench press or push-ups, overhead press, tricep dips. 3 sets of 8-12'},
            { day: 'Tuesday', focus: 'Strength', details: 'Full-body circuit (squats, push-ups, rows, planks), 3 rounds' },
            { day: 'Wednesday', focus: 'Rest', details: 'Rest day or light stretching' },
            { day: 'Thursday', focus: 'Pull', details: 'Rows, pull-ups or lat pulldowns, biceps curls. 3 sets of 8-12' },
            { day: 'Friday', focus: 'Full body and core', details: 'Deadlifts, planks, hanging or lying leg raises. 3 sets' },
            { day: 'Saturday', focus: 'Light cardio', details: 'Easy 20-30 minute walk or bike ride' },
            { day: 'Sunday', focus: 'Rest', details: 'Rest and eat enough protein' },
        ],
    },

    endurance: {
        title: 'Endurance Plan',
        description: 'Build your aerobic base with easy volume, one interval day, and a weekly long session.',
        days: [
            { day: 'Monday', focus: 'Easy run', details: 'Comfortable pace you can talk through, 20-30 minutes' },
            { day: 'Tuesday', focus: 'Strength', details: 'Legs and core: squats, lunges, glute bridges, planks' },
            { day: 'Wednesday', focus: 'Rest', details: 'Rest day or an easy walk' },
            { day: 'Thursday', focus: 'Intervals', details: '5 rounds of 2 minutes hard, 2 minutes easy' },
            { day: 'Friday', focus: 'Cross-training', details: 'Cycling or swimming, 30-45 minutes at an easy pace' },
            { day: 'Saturday', focus: 'Long session', details: 'Slow run or ride for 40-60 minutes, adding 5-10 minutes each week' },
            { day: 'Sunday', focus: 'Rest', details: 'Rest and stretch' },
        ],
    },

    cardio: {
        title: 'Cardio Plan',
        description: 'A variety of steady and interval sessions to strengthen your heart and lungs.',
        days: [
            { day: 'Monday', focus: 'Steady cardio', details: 'Jog or fast walk, 30 minutes' },
            { day: 'Tuesday', focus: 'HIIT', details: '20 minutes: 30 seconds hard, 30 seconds easy (jumping jacks, high knees, mountain climbers)' },
            { day: 'Wednesday', focus: 'Rest', details: 'Rest day or gentle stretching' },
            { day: 'Thursday', focus: 'Cycling', details: 'Steady ride, 40 minutes' },
            { day: 'Friday', focus: 'Intervals', details: 'Jump rope or rowing, 20 minutes of 1 minute hard, 1 minute easy' },
            { day: 'Saturday', focus: 'Long cardio', details: 'Swim or a long walk, 45 minutes' },
            { day: 'Sunday', focus: 'Rest', details: 'Rest and recover' },
        ],
    },

  maintain: {
        title: 'Maintenance Plan',
        description: 'A balanced week that keeps your strength, cardio, and mobility where they are.',
        days: [
            { day: 'Monday', focus: 'Strength', details: 'Full-body workout: squats, push-ups, rows, planks. 2-3 sets' },
            { day: 'Tuesday', focus: 'Cardio', details: '30 minutes of any cardio you enjoy' },
            { day: 'Wednesday', focus: 'Rest', details: 'Rest day or a casual walk' },
            { day: 'Thursday', focus: 'Strength', details: 'Full-body workout, 2-3 sets' },
            { day: 'Friday', focus: 'Fun activity', details: 'A sport, a hike, or a class' },
            { day: 'Saturday', focus: 'Mobility', details: 'Yoga or stretching, 30 minutes' },
            { day: 'Sunday', focus: 'Rest', details: 'Rest or an easy walk' },
        ],
    },
}