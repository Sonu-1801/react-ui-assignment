import React from 'react';

import { Meta, StoryFn } from '@storybook/react-webpack5';

import InputField, { InputFieldProps } from './InputField';

export default {
  title: 'Components/InputField',
  component: InputField,
} as Meta<InputFieldProps>;

const Template: StoryFn<InputFieldProps> = (args) => <InputField {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: 'Username',
  placeholder: 'Enter your username',
};

export const WithError = Template.bind({});
WithError.args = {
  label: 'Username',
  placeholder: 'Enter your username',
  invalid: true,
  errorMessage: 'This field is required',
};

export const PasswordField = Template.bind({});
PasswordField.args = {
  label: 'Password',
  type: 'password',
  showPasswordToggle: true,
};
