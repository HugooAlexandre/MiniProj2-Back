const Sponsor = require('../models/sponsor.model');
const { validationResult } = require('express-validator');
const SponsorMessages = require("../messages/sponsor.messages");

exports.get = async (req, res) => {
    try {
        const sponsors = await Sponsor.find(req.query);
        let message = SponsorMessages.success.s2;

        if (sponsors.length === 0) {
            message = SponsorMessages.success.s5;
        }

        message.body = sponsors;
        return res.status(message.http).send(message);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const { 
            name, animal, valor, creation_date, NIF, 
            cidade, codpostal, morada, telefone 
        } = req.body;

        const sponsor = await new Sponsor({
            name, animal, valor, creation_date, NIF,
            cidade, codpostal, morada, telefone
        }).save();

        let message = SponsorMessages.success.s0;
        message.body = sponsor;

        return res.status(message.http).send(message);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const sponsor = await Sponsor.findOneAndUpdate(
            { _id: req.params.id },
            { $set: req.body },
            { new: true }
        );

        if (!sponsor) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);

        let message = SponsorMessages.success.s1;
        message.body = sponsor;
        return res.status(message.http).send(message);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const result = await Sponsor.deleteOne({ _id: req.params.id });

        if (result.deletedCount <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        
        return res.status(SponsorMessages.success.s3.http).send(SponsorMessages.success.s3);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.getOne = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const sponsor = await Sponsor.findOne({ _id: req.params.id }).populate("questions");

        if (!sponsor) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        
        let message = SponsorMessages.success.s2;
        message.body = sponsor;
        return res.status(message.http).send(message);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.activate = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const result = await Sponsor.updateOne(
            { _id: req.params.id },
            { $set: { active: true } }
        );
        
        const found = result.matchedCount !== undefined ? result.matchedCount : result.n;

        if (found <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        
        return res.status(SponsorMessages.success.s6.http).send(SponsorMessages.success.s6);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.deactivate = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const result = await Sponsor.updateOne(
            { _id: req.params.id },
            { $set: { active: false } }
        );
        
        const found = result.matchedCount !== undefined ? result.matchedCount : result.n;

        if (found <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        
        return res.status(SponsorMessages.success.s4.http).send(SponsorMessages.success.s4);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};