
// Chaque fonction utilise la convention de callback Node (err, data) -> done(err, data)

const Person = require('../models/person');

// 1) Créer et sauvegarder une personne (instance + save)
const createAndSavePerson = (done) => {
  const examplePerson = new Person({ name: 'John Doe', age: 30, favoriteFoods: ['pizza', 'pasta'] });
  examplePerson.save((err, data) => done(err, data));
};

// 2) Créer plusieurs personnes (Model.create)
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => done(err, people));
};

// 3) Rechercher toutes les personnes par nom (Model.find)
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, people) => done(err, people));
};

// 4) Rechercher une personne par un aliment favori (Model.findOne)
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => done(err, person));
};

// 5) Rechercher par _id (Model.findById)
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, person) => done(err, person));
};

// 6) Find -> Edit -> Save : ajouter 'hamburger' aux favoriteFoods puis save
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    if (!person) return done(new Error('Person not found'));

    person.favoriteFoods.push('hamburger');
    person.save((saveErr, updatedPerson) => done(saveErr, updatedPerson));
  });
};

// 7) Find one and update: find by name and set age to 20, retourner le doc modifié
const findAndUpdate = (personName, done) => {
  const update = { age: 20 };
  const options = { new: true };
  Person.findOneAndUpdate({ name: personName }, update, options, (err, updatedDoc) => done(err, updatedDoc));
};

// 8) Supprimer par id (findByIdAndRemove)
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => done(err, removedDoc));
};

// 9) Supprimer plusieurs personnes nommées Mary (Model.remove)
const removeManyPeople = (done) => {
  Person.remove({ name: 'Mary' }, (err, result) => done(err, result));
};

// 10) Chaîner la requête: burritos, trier par name, limiter à 2, masquer age
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec((err, results) => done(err, results));
};

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
