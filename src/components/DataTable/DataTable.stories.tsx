import React from 'react';

import { Meta, StoryFn } from '@storybook/react-webpack5';

import DataTable, { DataTableProps, Column } from './DataTable';

interface User {
  id: number;
  name: string;
  email: string;
}

const data: User[] = [
  { id: 1, name: 'Alice', email: 'alice@test.com' },
  { id: 2, name: 'Bob', email: 'bob@test.com' },
];

const columns: Column<User>[] = [
  { key: 'id', title: 'ID' },
  { key: 'name', title: 'Name' },
  { key: 'email', title: 'Email' },
];

export default {
  title: 'Components/DataTable',
  component: DataTable,
} as Meta<DataTableProps<User>>;

const Template: StoryFn<DataTableProps<User>> = (args) => <DataTable {...args} />;

export const Default = Template.bind({});
Default.args = { data, columns };

export const Empty = Template.bind({});
Empty.args = { data: [], columns };

export const Loading = Template.bind({});
Loading.args = { data, columns, loading: true };
