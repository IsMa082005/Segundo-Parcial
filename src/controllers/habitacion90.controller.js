const habitaciones = [
    {id: 1, nombre: 'Habitación Sencilla'},
    {id: 2, nombre: 'Habitación Doble'},
    {id: 3, nombre: 'Suite Presidencial'}
];

const index = (req, res) => {
    res.render('habitaciones/index', { habitaciones });
};

const show = (req, res) => {
    const { id } = req.params;
    const habitacion = habitaciones.find(h => h.id === parseInt(id));

    if (!habitacion) {
        res.status(404).send('Habitación no encontrada');
    } else {
        res.render('habitaciones/show', { habitacion });
    }
};

const create = (req, res) => {
    res.render('habitaciones/create');
};

const store = (req, res) => {
    const { nombre } = req.body; // Corregido: 'tipodehabitacion' a 'nombre'
    const nuevaHabitacion = {
        id: habitaciones.length + 1,
        nombre
    };

    habitaciones.push(nuevaHabitacion);
    res.redirect('/habitaciones');
};

module.exports = {
    index,
    show,
    create,
    store
};