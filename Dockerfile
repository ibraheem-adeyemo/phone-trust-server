# use node.js LTS image
FROM node:18

# set working directory in the container
WORKDIR usr/src/app

# copy package.json and package-lock.json to the working directory
COPY package*.json ./

# install dependencies
RUN npm install

# copy the rest of the application code to the working directory
COPY . .

# expose the port the app runs on
EXPOSE 3901

# start the application
CMD ["node", "server.js"]
