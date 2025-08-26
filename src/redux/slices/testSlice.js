import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  testName: "",
  questions: [
    {
      text: "",
      options: [{ text: "", selected: false }],
      singleChoice: true,
    },
  ],
  isLoading: false,
  error: null,
};

export const testSlice = createSlice({
  name: "test",
  initialState,
  reducers: {
    setTestName(state, action) {
      state.testName = action.payload;
    },
    addQuestion(state, action) {
      const newQuestion = action.payload?.question || {
        text: "",
        options: [{ text: "", selected: false }],
        singleChoice: true,
      };
      state.questions.push(newQuestion);
    },
    deleteQuestion: (state, action) => {
      const { index } = action.payload;
      state.questions.splice(index, 1);
    },
    updateQuestionText(state, action) {
      const { index, text } = action.payload;
      state.questions[index].text = text;
    },
    addOption: (state, action) => {
      const { questionIndex, value } = action.payload;
      state.questions[questionIndex].options.push({
        text: value || "",
        selected: false,
      });
    },
    updateOption(state, action) {
      const { questionIndex, optionIndex, value } = action.payload;
      state.questions[questionIndex].options[optionIndex].text = value;
    },
    deleteOption: (state, action) => {
      const { questionIndex, optionIndex } = action.payload;
      state.questions[questionIndex].options.splice(optionIndex, 1);
    },
    toggleSingleChoice(state, action) {
      const { questionIndex, isSingleChoice } = action.payload;
      state.questions[questionIndex].singleChoice = isSingleChoice;
    },
    toggleOptionSelection(state, action) {
      const { questionIndex, optionIndex } = action.payload;
      const question = state.questions[questionIndex];

      if (question.singleChoice) {
        // For single choice, deselect all other options
        question.options.forEach((option, idx) => {
          option.selected = idx === optionIndex;
        });
      } else {
        // For multiple choice, toggle the selected option
        question.options[optionIndex].selected =
          !question.options[optionIndex].selected;
      }
    },
    reset(state) {
      state.testName = "";
      state.questions = [
        {
          text: "",
          options: [{ text: "", selected: false }],
          singleChoice: true,
        },
      ];
    },
  },
});

export const {
  setTestName,
  addQuestion,
  deleteQuestion,
  updateQuestionText,
  addOption,
  updateOption,
  deleteOption,
  toggleSingleChoice,
  toggleOptionSelection,
  reset,
} = testSlice.actions;

export default testSlice.reducer;
