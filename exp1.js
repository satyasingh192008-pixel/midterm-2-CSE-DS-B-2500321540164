const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Create GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        id: Int
        name: String
        course: String
    }
`);

// Create Resolver
const root = {
    hello: () => {
        return "Hello GraphQL!";
    },

    student: () => {
        return {
            id: 1,
            name: "Satya Vikram Singh",
            course: "B.Tech CSE"
        };
    }
};

// Setup GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
});